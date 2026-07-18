import "dotenv/config";

function numberFromEnv(name, fallback) {
  const value = process.env[name];
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  isProduction: process.env.NODE_ENV === "production",
  port: numberFromEnv("PORT", 10000),

  nvidiaApiKey: process.env.NVIDIA_API_KEY || "",
  nvidiaModel: process.env.NVIDIA_MODEL || "nvidia/llama-3.3-nemotron-super-49b-v1.5",
  nvidiaTimeoutMs: numberFromEnv("NVIDIA_TIMEOUT_MS", 60000),
  nvidiaMaxTokens: numberFromEnv("NVIDIA_MAX_TOKENS", 450),
  nvidiaTemperature: numberFromEnv("NVIDIA_TEMPERATURE", 0.6),
  nvidiaTopP: numberFromEnv("NVIDIA_TOP_P", 0.95),
  corsOrigin: process.env.CORS_ORIGIN || "*",
  rateLimitWindowMs: numberFromEnv("RATE_LIMIT_WINDOW_MS", 60000),
  rateLimitMax: numberFromEnv("RATE_LIMIT_MAX", 90),
  maxHistoryMessages: numberFromEnv("MAX_HISTORY_MESSAGES", 18),
  maxContextChars: numberFromEnv("MAX_CONTEXT_CHARS", 12000),
  knowledgeCacheItems: numberFromEnv("KNOWLEDGE_CACHE_ITEMS", 120)
};
