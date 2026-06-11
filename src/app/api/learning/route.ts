import { type NextRequest, NextResponse } from "next/server";
import { MOCK_LEARNING_PATHS } from "@/lib/mock-data";
import type { ApiResponse, LearningPath } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const goalId = searchParams.get("goalId");
  const difficulty = searchParams.get("difficulty");

  let paths = [...MOCK_LEARNING_PATHS];
  if (goalId) paths = paths.filter((p) => p.goalId === goalId);

  if (difficulty) {
    paths = paths.map((p) => ({
      ...p,
      resources: p.resources.filter((r) => r.difficulty === difficulty),
    }));
  }

  const response: ApiResponse<{ paths: LearningPath[]; count: number }> = {
    data: { paths, count: paths.length },
    success: true,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(response);
}
