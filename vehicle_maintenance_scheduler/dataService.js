const axios = require("axios");

const DEPOTS_API_URL = process.env.DEPOTS_API_URL;
const TASKS_API_URL = process.env.TASKS_API_URL;

const sampleDepots = [
  { id: 1, name: "Depot A", mechanicHours: 8 },
  { id: 2, name: "Depot B", mechanicHours: 7 }
];

const sampleTasks = [
  { id: 101, depotId: 1, name: "Unload packages", duration: 3, impact: 40 },
  { id: 102, depotId: 1, name: "Vehicle check", duration: 4, impact: 50 },
  { id: 103, depotId: 1, name: "Inventory update", duration: 2, impact: 25 },
  { id: 104, depotId: 1, name: "Route planning", duration: 5, impact: 60 },
  { id: 201, depotId: 2, name: "Sort parcels", duration: 3, impact: 35 },
  { id: 202, depotId: 2, name: "Fuel trucks", duration: 2, impact: 30 },
  { id: 203, depotId: 2, name: "Repair scanner", duration: 4, impact: 55 },
  { id: 204, depotId: 2, name: "Clean loading area", duration: 1, impact: 10 }
];

async function fetchDepots() {
  if (!DEPOTS_API_URL) {
    console.log("Using sample depot data");
    return sampleDepots;
  }

  const response = await axios.get(DEPOTS_API_URL);
  return response.data;
}

async function fetchTasks() {
  if (!TASKS_API_URL) {
    console.log("Using sample task data");
    return sampleTasks;
  }

  const response = await axios.get(TASKS_API_URL);
  return response.data;
}

module.exports = { fetchDepots, fetchTasks, sampleDepots, sampleTasks };
