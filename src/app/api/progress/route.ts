import { type NextRequest, NextResponse } from "next/server";
import { MOCK_GOALS, MOCK_PROGRESS } from "@/lib/mock-data";
import type { ApiResponse, ProgressEntry } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const goalId = searchParams.get("goalId");

  let entries = [...MOCK_PROGRESS];
  if (goalId) entries = entries.filter((p) => p.goalId === goalId);

  // Build trend data per goal
  const trendByGoal = MOCK_GOALS.map((goal) => {
    const history = MOCK_PROGRESS.filter((p) => p.goalId === goal.id);
    return {
      goalId: goal.id,
      goalTitle: goal.title,
      category: goal.category,
      currentProgress: goal.progress,
      history: history.map((h) => ({ date: h.date, progress: h.progress })),
    };
  });

  const response: ApiResponse<{
    entries: ProgressEntry[];
    trends: typeof trendByGoal;
    overallAverage: number;
  }> = {
    data: {
      entries,
      trends: trendByGoal,
      overallAverage: Math.round(
        MOCK_GOALS.reduce((s, g) => s + g.progress, 0) / MOCK_GOALS.length
      ),
    },
    success: true,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(response);
}
