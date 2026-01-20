const Logger = {
  info(message, ...args) {
    if (process.env.NODE_ENV !== "test") {
      console.log(`[INFO] ${message}`, ...args);
    }
  },

  error(message, ...args) {
    if (process.env.NODE_ENV !== "test") {
      console.error(`[ERROR] ${message}`, ...args);
    }
  },

  warn(message, ...args) {
    if (process.env.NODE_ENV !== "test") {
      console.warn(`[WARN] ${message}`, ...args);
    }
  },

  debug(message, ...args) {
    if (process.env.NODE_ENV === "development") {
      console.debug(`[DEBUG] ${message}`, ...args);
    }
  },
};

export default Logger;
