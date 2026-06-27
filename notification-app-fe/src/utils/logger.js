const LOG_LEVELS = {
  INFO: "INFO",
  WARN: "WARN",
  ERROR: "ERROR",
  DEBUG: "DEBUG",
};

function log(level, message, data = null) {
  const logEntry = {
    level,
    message,
    data,
    timestamp: new Date().toISOString(),
  };

  console.log(logEntry);
}

export const logger = {
  info: (message, data) => log(LOG_LEVELS.INFO, message, data),

  warn: (message, data) => log(LOG_LEVELS.WARN, message, data),

  error: (message, data) => log(LOG_LEVELS.ERROR, message, data),

  debug: (message, data) => log(LOG_LEVELS.DEBUG, message, data),
};