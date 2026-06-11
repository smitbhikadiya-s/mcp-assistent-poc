import { type NextRequest, NextResponse } from "next/server";
import { MOCK_GOALS } from "@/lib/mock-data";
import type { ApiResponse, Goal } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const status = searchParams.get("status");
  const priority = searchParams.get("priority");

  let goals = [...MOCK_GOALS];

  if (category) goals = goals.filter((g) => g.category === category);
  if (status) goals = goals.filter((g) => g.status === status);
  if (priority) goals = goals.filter((g) => g.priority === priority);

  const response: ApiResponse<{ goals: Goal[]; summary: Record<string, unknown> }> = {
    data: {
      goals,
      summary: {
        total: goals.length,
        byStatus: {
          not_started: goals.filter((g) => g.status === "not_started").length,
          in_progress: goals.filter((g) => g.status === "in_progress").length,
          completed: goals.filter((g) => g.status === "completed").length,
          paused: goals.filter((g) => g.status === "paused").length,
        },
        averageProgress:
          goals.length > 0
            ? Math.round(goals.reduce((s, g) => s + g.progress, 0) / goals.length)
            : 0,
      },
    },
    success: true,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(response);
}
