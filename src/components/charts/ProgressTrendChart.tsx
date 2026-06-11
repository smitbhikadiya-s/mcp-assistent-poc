"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { MOCK_GOALS, MOCK_PROGRESS } from "@/lib/mock-data";
import { CHART_COLORS } from "@/lib/constants";

interface ProgressTrendProps {
  goalIds?: string[];
}

export function ProgressTrendChart({ goalIds }: ProgressTrendProps) {
  // Build a unified date-indexed series
  const goals = goalIds
    ? MOCK_GOALS.filter((g) => goalIds.includes(g.id))
    : MOCK_GOALS.filter((g) => g.status === "in_progress").slice(0, 3);

  const allDates = [...new Set(MOCK_PROGRESS.map((p) => p.date))].sort();

  const data = allDates.map((date) => {
    const point: Record<string, unknown> = { date: date.slice(5) }; // MM-DD
    goals.forEach((g) => {
      const entry = MOCK_PROGRESS.find((p) => p.goalId === g.id && p.date === date);
      if (entry) point[g.title.split(" ").slice(0, 2).join(" ")] = entry.progress;
    });
    return point;
  });

  const goalLabels = goals.map((g) => g.title.split(" ").slice(0, 2).join(" "));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data} margin={{ top: 4, right: 8, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#94a3b8" }} />
        <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#94a3b8" }} unit="%" />
        <Tooltip
          contentStyle={{
            fontSize: 12,
            borderRadius: 8,
            border: "1px solid #e2e8f0",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
          }}
          formatter={(value: unknown) => [`${value}%`, ""]}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {goalLabels.map((label, i) => (
          <Line
            key={label}
            type="monotone"
            dataKey={label}
            stroke={CHART_COLORS[i % CHART_COLORS.length]}
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
            connectNulls
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
