import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

function ProgressChart({ data = [] }) {
  console.log("📊 ProgressChart data:", data);

  if (!Array.isArray(data) || data.length === 0) {
    return null;
  }

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <XAxis dataKey="date" tick={{ fontSize: 12 }} />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar
          dataKey="count"
          fill="#22c55e"
          radius={[8, 8, 0, 0]}
        >
          <LabelList
            position="center"
            formatter={(value) =>
              value >= 3 ? "🔥" : value === 2 ? "🏋️‍♀️" : "🧘‍♀️"
            }
            fill="#ffffff"
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export default ProgressChart;

//this is the ProgressChart component that uses Recharts to create a responsive bar chart visualizing workout data. It includes custom labels based on the count of workouts per day.