const levels = ["error", "warn", "info", "http", "debug"];

function write(level, message, meta) {
  const payload = {
    level,
    time: new Date().toISOString(),
    message,
    ...(meta instanceof Error
      ? { error: meta.message, stack: meta.stack }
      : meta
        ? { meta }
        : {})
  };
  const line = JSON.stringify(payload);
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.log(line);
}

export const logger = Object.fromEntries(levels.map((level) => [level, (message, meta) => write(level, message, meta)]));
