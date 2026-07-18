import { memoryService } from "../services/memoryService.js";
import { retrievalService } from "../services/retrievalService.js";
import { promptService } from "../services/promptService.js";
import { nvidiaService } from "../services/nvidiaService.js";
import { setupSse, sendSse } from "../utils/sse.js";
import { logger } from "../utils/logger.js";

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

    if (body.stream === false) {
      if (!retrieval.hasContext) {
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

    if (!retrieval.hasContext) {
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

