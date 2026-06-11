"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { MCP_TOOLS } from "@/lib/mock-data";
import { CHART_COLORS } from "@/lib/constants";

export function ToolUsageChart() {
  const data = MCP_TOOLS.map((tool) => ({
    name: tool.name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).split(" ").slice(0, 2).join("\n"),
    executions: tool.executionCount,
    latency: tool.avgLatencyMs,
  }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -10, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#94a3b8" }} interval={0} />
        <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
        <Tooltip
          contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }}
          formatter={(value: unknown) => [String(value), "Executions"] as [string, string]}
        />
        <Bar dataKey="executions" radius={[4, 4, 0, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
