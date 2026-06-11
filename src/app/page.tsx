"use client";

import { TrendingUp, Target, Zap, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/PageHeader";
import { GoalCard } from "@/components/goals/GoalCard";
import { ProgressTrendChart } from "@/components/charts/ProgressTrendChart";
import { ToolUsageChart } from "@/components/charts/ToolUsageChart";
import { ResourceAccessChart } from "@/components/charts/ResourceAccessChart";
import { MOCK_GOALS, MCP_TOOLS, MCP_RESOURCES, MOCK_TOOL_EXECUTIONS } from "@/lib/mock-data";
import { CATEGORY_CONFIG } from "@/lib/constants";

export default function DashboardPage() {
  const inProgress = MOCK_GOALS.filter((g) => g.status === "in_progress").length;
  const avgProgress = Math.round(MOCK_GOALS.reduce((s, g) => s + g.progress, 0) / MOCK_GOALS.length);
  const totalToolExecutions = MCP_TOOLS.reduce((s, t) => s + t.executionCount, 0);
  const totalResourceAccesses = MCP_RESOURCES.reduce((s, r) => s + r.accessCount, 0);

  const statCards = [
    { title: "Total Goals", value: MOCK_GOALS.length, sub: `${inProgress} in progress`, icon: Target, color: "text-indigo-600", bg: "bg-indigo-50" },
    { title: "Avg Progress", value: `${avgProgress}%`, sub: "Across all goals", icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
    { title: "Tool Executions", value: totalToolExecutions, sub: "5 MCP tools active", icon: Zap, color: "text-purple-600", bg: "bg-purple-50" },
    { title: "Resource Accesses", value: totalResourceAccesses, sub: "3 resources registered", icon: Activity, color: "text-orange-600", bg: "bg-orange-50" },
  ];

  return (
    <div>
      <PageHeader title="Dashboard" description="Overview of your goals, progress metrics, and MCP tool activity." badge="Live" />
      <div className="grid grid-cols-4 gap-4 mb-8">
        {statCards.map((card) => (
          <Card key={card.title} className="border-slate-200">
            <CardContent className="pt-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-medium">{card.title}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{card.value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{card.sub}</p>
                </div>
                <div className={`w-9 h-9 rounded-lg ${card.bg} flex items-center justify-center`}>
                  <card.icon className={`w-4 h-4 ${card.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-6 mb-8">
        <Card className="col-span-2 border-slate-200">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-slate-700">Goal Progress Trends</CardTitle>
              <Badge variant="secondary" className="text-xs">Last 6 months</Badge>
            </div>
          </CardHeader>
          <CardContent><ProgressTrendChart /></CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">Resource Access</CardTitle>
          </CardHeader>
          <CardContent><ResourceAccessChart /></CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-3 gap-6 mb-8">
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">Tool Usage</CardTitle>
          </CardHeader>
          <CardContent><ToolUsageChart /></CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">Tool Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {MCP_TOOLS.map((tool) => (
                <div key={tool.name} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                  <div>
                    <p className="text-xs font-medium text-slate-700">{tool.name.replace(/_/g, " ")}</p>
                    <p className="text-xs text-slate-400">{tool.executionCount} executions</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-slate-700">{tool.avgLatencyMs}ms</p>
                    <p className="text-xs text-green-500">avg latency</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-slate-700">Recent Executions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {MOCK_TOOL_EXECUTIONS.slice(-4).reverse().map((ex) => (
                <div key={ex.id} className="flex items-start gap-2 py-1.5 border-b border-slate-100 last:border-0">
                  <div className={`mt-0.5 w-1.5 h-1.5 rounded-full shrink-0 ${ex.status === "success" ? "bg-green-500" : "bg-red-500"}`} />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-700 truncate">{ex.toolName.replace(/_/g, " ")}</p>
                    <p className="text-xs text-slate-400">{ex.latencyMs}ms</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-slate-700">All Goals</h2>
          <div className="flex gap-1.5">
            {(Object.keys(CATEGORY_CONFIG) as Array<keyof typeof CATEGORY_CONFIG>).map((cat) => (
              <span key={cat} className={`text-xs px-2 py-0.5 rounded-full ${CATEGORY_CONFIG[cat].bg} ${CATEGORY_CONFIG[cat].color}`}>
                {CATEGORY_CONFIG[cat].icon} {CATEGORY_CONFIG[cat].label}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {MOCK_GOALS.map((goal) => (<GoalCard key={goal.id} goal={goal} />))}
        </div>
      </div>
    </div>
  );
}