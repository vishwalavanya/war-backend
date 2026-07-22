import { memoryService } from "../services/memoryService.js";
import { retrievalService } from "../services/retrievalService.js";
import { promptService } from "../services/promptService.js";
import { nvidiaService } from "../services/nvidiaService.js";
import { setupSse, sendSse } from "../utils/sse.js";
import { logger } from "../utils/logger.js";

// A message is "conversational" (not a new knowledge query) when:
// - it is very short (under 20 chars), like "yaa sure", "ok", "yes", "tell me"
// - AND there is conversation history (session has context)
// In this case, we should NOT fire the fallback even if retrieval has no docs.
// Krishna can answer from the history context alone.
function isConversationalReply(message, session) {
  const trimmed = (message || "").trim();
  const isShort = trimmed.length < 25;
  const hasHistory = session.history.length > 0;
  const affirmatives = ["yes", "yaa", "ya", "sure", "ok", "okay", "haan", "go ahead", "tell me", "please", "continue", "yep", "yup", "yeah"];
  const isAffirmative = affirmatives.some((word) => trimmed.toLowerCase().includes(word));
  return isShort && hasHistory && isAffirmative;
}

export async function chat(req, res) {
  const body = req.body;
  const session = memoryService.getOrCreate(body.sessionId);
  memoryService.updateContext(session, {
    day: body.day ?? session.currentDay,
    location: body.location ?? session.currentLocation,
    character: body.character ?? session.currentCharacter,
    topic: body.topic ?? session.currentTopic,
    weapon: body.weapon ?? session.currentWeapon,
    timeline: body.timeline ?? session.currentTimeline
  });
  const controller = new AbortController();
  req.on("close", () => controller.abort());

  try {
    const retrieval = await retrievalService.retrieve({
      message: body.message,
      session,
      overrides: { day: body.day }
    });

    memoryService.addMessage(session, "user", body.message);

    // Allow LLM to answer using conversation history even when retrieval finds nothing.
    // This handles short replies like "yaa sure", "ok tell me", "yes" that follow
    // a Krishna offer like "Would you like to travel to Ashvatthama's story?"
    const conversational = isConversationalReply(body.message, session);
    const canAnswer = retrieval.hasContext || conversational;

    if (body.stream === false) {
      if (!canAnswer) {
        const fallback = "I do not know from the traditions available in this knowledge base.";
        memoryService.addAssistantMessage(session, fallback);
        return res.json({
          session: memoryService.publicSession(session),
          reply: fallback,
          retrieval: {
            activeDay: retrieval.activeDay,
            files: retrieval.files,
            folders: retrieval.folders
          }
        });
      }

      const messages = promptService.buildMessages({
        message: body.message,
        session,
        retrieval,
        language: body.language
      });

      let fullText = "";
      await nvidiaService.streamChat({
        messages,
        signal: controller.signal,
        onToken: (token) => {
          fullText += token;
        }
      });

      memoryService.addAssistantMessage(session, fullText);
      return res.json({
        session: memoryService.publicSession(session),
        reply: fullText,
        retrieval: {
          activeDay: retrieval.activeDay,
          files: retrieval.files,
          folders: retrieval.folders
        }
      });
    }

    setupSse(res);
    sendSse(res, "meta", {
      session: memoryService.publicSession(session),
      retrieval: {
        activeDay: retrieval.activeDay,
        files: retrieval.files,
        folders: retrieval.folders
      }
    });

    if (!canAnswer) {
      const fallback = "I do not know from the traditions available in this knowledge base.";
      sendSse(res, "token", { token: fallback });
      memoryService.addAssistantMessage(session, fallback);
      sendSse(res, "done", { session: memoryService.publicSession(session) });
      return res.end();
    }

    const messages = promptService.buildMessages({
      message: body.message,
      session,
      retrieval,
      language: body.language
    });

    let fullText = "";
    await nvidiaService.streamChat({
      messages,
      signal: controller.signal,
      onToken: (token) => {
        fullText += token;
        sendSse(res, "token", { token });
      },
      onMeta: (meta) => {
        if (meta?.usage && meta?.done) sendSse(res, "usage", meta.usage);
      }
    });

    memoryService.addAssistantMessage(session, fullText);
    sendSse(res, "done", { session: memoryService.publicSession(session) });
    return res.end();
  } catch (error) {
    if (controller.signal.aborted) {
      logger.info("Chat stream aborted by client", { sessionId: session.id });
      return;
    }
    logger.error("Chat stream failed", error);
    if (body.stream === false && !res.headersSent) {
      return res.status(500).json({
        error: "ChatError",
        message: error.message || "Chat failed."
      });
    }
    sendSse(res, "error", {
      message: error.message || "Streaming failed."
    });
    return res.end();
  }
}
