import { createServer } from "node:http";
import { app } from "./src/app.js";
import { env } from "./src/config/env.js";
import { logger } from "./src/utils/logger.js";
import { knowledgeStore } from "./src/services/knowledgeStore.js";

const server = createServer(app);

async function start() {
  await knowledgeStore.initialize();

  server.listen(env.port, () => {
    logger.info(`Mahabharata Time Travel backend listening on port ${env.port}`);
  });
}

process.on("SIGTERM", () => {
  logger.info("SIGTERM received. Closing server.");
  server.close(() => process.exit(0));
});

process.on("SIGINT", () => {
  logger.info("SIGINT received. Closing server.");
  server.close(() => process.exit(0));
});

start().catch((error) => {
  logger.error("Failed to start server", error);
  process.exit(1);
});
