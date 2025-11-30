import fs from "fs";

const logError = (message, src) => {
  let now = new Date().toLocaleString();
  let errorData = {
    message: message,
  };

  if (src) {
    errorData.source = src;
  }

  let msg = `[${now}]: ${JSON.stringify(errorData, null, 3)}\n\n`;

  fs.appendFile("./logs/errors.log", msg, (err) => {
    if (err) {
      console.log("error in the appendFile method", err);
    }
  });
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

  fs.appendFile("./logs/events.log", msg, (err) => {
    if (err) {
      console.log("error in the appendFile method", err);
    }
  });
};

/**
 * Exports methods for logging data into to their intended log files
 */
export default {
  logError,
  logEvent,
};
