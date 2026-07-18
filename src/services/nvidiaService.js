import { env } from "../config/env.js";
import { AppError } from "../utils/appError.js";
import { logger } from "../utils/logger.js";

const NVIDIA_CHAT_URL = "https://integrate.api.nvidia.com/v1/chat/completions";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class NvidiaService {
  async streamChat({ messages, signal, onToken, onMeta }) {
    if (!env.nvidiaApiKey) {
      throw new AppError("NVIDIA_API_KEY is not configured.", 500);
    }

    return this.#streamOnce({ messages, signal, onToken, onMeta });
  }

  async #streamOnce({ messages, signal, onToken, onMeta }) {
    const timeout = AbortSignal.timeout(env.nvidiaTimeoutMs);
    const combinedSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;

    const response = await fetch(NVIDIA_CHAT_URL, {
      method: "POST",
      signal: combinedSignal,
      headers: {
        "Authorization": `Bearer ${env.nvidiaApiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: env.nvidiaModel,
        messages,
        temperature: env.nvidiaTemperature,
        top_p: env.nvidiaTopP,
        max_tokens: env.nvidiaMaxTokens,
        frequency_penalty: 0,
        presence_penalty: 0,
        stream: true
      })
    });

    if (!response.ok || !response.body) {
      const text = await response.text().catch(() => "");
      throw new AppError(`NVIDIA request failed with ${response.status}.`, response.status >= 500 ? 502 : 500, text.slice(0, 500));
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let fullText = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith(":")) continue;
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") {
          onMeta?.({ done: true });
          return fullText;
        }

        try {
          const parsed = JSON.parse(data);
          const token = parsed.choices?.[0]?.delta?.content || "";
          if (token) {
            fullText += token;
            onToken(token);
          }
          if (parsed.usage) onMeta?.({ usage: parsed.usage, finalOnly: true });
        } catch (error) {
          logger.warn("Failed to parse NVIDIA stream chunk", { data: data.slice(0, 200), error: error.message });
        }
      }
    }

    return fullText;
  }
}

export const nvidiaService = new NvidiaService();
