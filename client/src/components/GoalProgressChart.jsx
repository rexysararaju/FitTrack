import React from "react";
import ProgressChart from "./ProgressChart";

function GoalProgressChart({ workouts = [] }) { //here we are calling the workouts prop
  if (!Array.isArray(workouts) || workouts.length === 0) return null;

  const map = {};

  workouts.forEach((w) => {
    if (!w.date) return;
    map[w.date] = (map[w.date] || 0) + 1;
  });

  const data = Object.keys(map)
    .sort()
    .slice(-7)
    .map((date) => ({
      date,
      count: map[date],
    }));

  return <ProgressChart data={data} />;
}


export default GoalProgressChart;
//this is the GoalProgressChart component that visualizes the user's workout progress over the last 7 days using a bar chart. It processes the workouts data to count the number of workouts per day and formats it for the ProgressChart component.