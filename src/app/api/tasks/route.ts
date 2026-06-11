import { type NextRequest, NextResponse } from "next/server";
import { MOCK_TASKS } from "@/lib/mock-data";
import type { ApiResponse, Task } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const goalId = searchParams.get("goalId");
  const status = searchParams.get("status");

  let tasks = [...MOCK_TASKS];

  if (goalId) tasks = tasks.filter((t) => t.goalId === goalId);
  if (status) tasks = tasks.filter((t) => t.status === status);

  const response: ApiResponse<{ tasks: Task[]; count: number }> = {
    data: { tasks, count: tasks.length },
    success: true,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(response);
}

export async function POST(request: NextRequest) {
  const body = await request.json() as Partial<Task>;

  if (!body.goalId || !body.title) {
    return NextResponse.json(
      { success: false, message: "goalId and title are required" },
      { status: 400 }
    );
  }

  const newTask: Task = {
    id: `t_${Date.now()}`,
    goalId: body.goalId,
    title: body.title,
    description: body.description ?? "",
    status: "todo",
    priority: body.priority ?? "medium",
    dueDate: body.dueDate ?? new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0],
    estimatedHours: body.estimatedHours ?? 2,
    createdAt: new Date().toISOString().split("T")[0],
  };

  const response: ApiResponse<{ task: Task }> = {
    data: { task: newTask },
    success: true,
    message: "Task created successfully",
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(response, { status: 201 });
}
