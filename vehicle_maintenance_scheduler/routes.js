const express = require("express");
const { fetchDepots, fetchTasks } = require("./dataService");
const { getSelectedTasksForDepots } = require("./scheduler");
const { writeLog } = require("../logging_middleware/logger");

const router = express.Router();

router.get("/health", async (req, res) => {
  const logResult = await writeLog("backend", "info", "maintenance-scheduler", "Health API called");

  res.json({
    status: "ok",
    logSent: logResult.success
  });
});

router.get("/selected-tasks", async (req, res) => {
  try {
    console.log("Fetching depot and task data...");
    await writeLog("backend", "info", "maintenance-scheduler", "Selecting vehicle tasks");

    const depots = await fetchDepots();
    const tasks = await fetchTasks();
    const output = getSelectedTasksForDepots(depots, tasks);

    res.json(output);
  } catch (error) {
    console.log("API error:", error.message);
    await writeLog("backend", "error", "maintenance-scheduler", error.message);

    res.status(500).json({
      message: "Failed to select maintenance tasks",
      error: error.message
    });
  }
});

module.exports = router;
