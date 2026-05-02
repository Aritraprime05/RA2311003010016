function selectBestTasks(tasks, mechanicHours) {
  const totalTasks = tasks.length;
  const dp = Array.from({ length: totalTasks + 1 }, () =>
    Array(mechanicHours + 1).fill(0)
  );

  for (let i = 1; i <= totalTasks; i++) {
    const task = tasks[i - 1];

    for (let hours = 0; hours <= mechanicHours; hours++) {
      dp[i][hours] = dp[i - 1][hours];

      if (task.duration <= hours) {
        const includeTask = task.impact + dp[i - 1][hours - task.duration];
        dp[i][hours] = Math.max(dp[i][hours], includeTask);
      }
    }
  }

  const selectedTasks = [];
  let hoursLeft = mechanicHours;

  // Backtrack to find selected tasks
  for (let i = totalTasks; i > 0; i--) {
    if (dp[i][hoursLeft] !== dp[i - 1][hoursLeft]) {
      const task = tasks[i - 1];
      selectedTasks.push(task);
      hoursLeft -= task.duration;
    }
  }

  selectedTasks.reverse();

  return {
    selectedTasks,
    totalImpact: dp[totalTasks][mechanicHours],
    totalDuration: selectedTasks.reduce((sum, task) => sum + task.duration, 0)
  };
}

function getSelectedTasksForDepots(depots, tasks) {
  return depots.map((depot) => {
    const depotTasks = tasks.filter((task) => task.depotId === depot.id);
    const result = selectBestTasks(depotTasks, depot.mechanicHours);

    return {
      depotId: depot.id,
      depotName: depot.name,
      mechanicHours: depot.mechanicHours,
      ...result
    };
  });
}

module.exports = { selectBestTasks, getSelectedTasksForDepots };
