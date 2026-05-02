const axios = require("axios");

const LOG_API_URL = process.env.LOG_API_URL || `http://localhost:${process.env.PORT || 3000}/logs`;
const LOG_API_TOKEN = process.env.LOG_API_TOKEN || "sample-token";

const validStacks = ["backend", "frontend"];
const validLevels = ["debug", "info", "warn", "error", "fatal"];

function isValidInput(stack, level, packageName, message) {
  return (
    validStacks.includes(stack) &&
    validLevels.includes(level) &&
    typeof packageName === "string" &&
    packageName.length > 0 &&
    typeof message === "string" &&
    message.length > 0
  );
}

async function writeLog(stack, level, packageName, message) {
  if (!isValidInput(stack, level, packageName, message)) {
    console.log("Invalid log input");
    return { success: false, error: "Invalid log input" };
  }

  const logData = {
    stack,
    level,
    package: packageName,
    message
  };

  try {
    await axios.post(LOG_API_URL, logData, {
      headers: {
        Authorization: `Bearer ${LOG_API_TOKEN}`
      }
    });

    return { success: true };
  } catch (error) {
    console.log("Log failed, retrying once...");

    try {
      await axios.post(LOG_API_URL, logData, {
        headers: {
          Authorization: `Bearer ${LOG_API_TOKEN}`
        }
      });

      return { success: true, retried: true };
    } catch (retryError) {
      console.log("Log retry failed:", retryError.message);
      return { success: false, error: retryError.message };
    }
  }
}

module.exports = { writeLog };
