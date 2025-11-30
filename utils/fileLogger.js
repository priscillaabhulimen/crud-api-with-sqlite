import fileUtil from "./file.js"

const logError = (message, src) => {
  let now = new Date().toLocaleString();
  let errorData = {
    message: message,
  };

  if (src) {
    errorData.source = src;
  }

  let msg = `[${now}]: ${JSON.stringify(errorData, null, 3)}\n\n`;

  fileUtil.appendFile({
    path: "./logs/errors.log",
    msg: msg,
  })
  
};

const logEvent = (message, src) => {
  let now = new Date().toLocaleString();
  let eventData = {
    event: message,
  };

  if (src) {
    eventData.src = src;
  }
  let msg = `[${now}]: ${JSON.stringify(eventData, null, 3)}\n\n`;

  fileUtil.appendFile({
    path: "./logs/events.log",
    msg: msg,
  })
};

/**
 * Exports methods for logging data into to their intended log files
 */
export default {
  logError,
  logEvent,
};
