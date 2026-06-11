import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  MOCK_GOALS,
  MOCK_TASKS,
  MOCK_PROGRESS,
  MOCK_LEARNING_PATHS,
} from "@/lib/mock-data";
import type { MCPToolExecution, MCPToolName, Task } from "@/types";

const TOOL_NAMES = [
  "get_goals",
  "get_goal_progress",
  "recommend_learning_path",
  "generate_weekly_plan",
  "create_followup_task",
] as const;

const ExecuteSchema = z.object({
  // Accept both `tool` (legacy) and `toolName` (playground UI)
  tool: z.enum(TOOL_NAMES).optional(),
  toolName: z.enum(TOOL_NAMES).optional(),
  input: z.record(z.string(), z.unknown()),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = ExecuteSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, message: "Invalid request", errors: parsed.error.issues },
      { status: 400 }
    );
  }

  const { tool: toolField, toolName: toolNameField, input } = parsed.data;
  const tool = toolField ?? toolNameField;
  if (!tool) {
    return NextResponse.json(
      { success: false, message: "Either 'tool' or 'toolName' is required" },
      { status: 400 }
    );
  }
  const startTime = Date.now();

  let output: unknown;
  let status: "success" | "error" = "success";
  let message: string | undefined;

  try {
    output = await executeTool(tool as MCPToolName, input as Record<string, unknown>);
  } catch (err) {
    status = "error";
    message = err instanceof Error ? err.message : "Tool execution failed";
    output = null;
  }

  const latencyMs = Date.now() - startTime;

  const execution: MCPToolExecution = {
    id: `ex_${Date.now()}`,
    toolName: tool as MCPToolName,
    input: input as Record<string, unknown>,
    output,
    latencyMs,
    status,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json({ success: status === "success", execution, message });
}

async function executeTool(
  tool: MCPToolName,
  input: Record<string, unknown>
): Promise<unknown> {
  // Simulate network latency
  await new Promise((r) => setTimeout(r, 30 + Math.random() * 80));

  switch (tool) {
    case "get_goals": {
      let goals = [...MOCK_GOALS];
      if (input.category) goals = goals.filter((g) => g.category === input.category);
      if (input.status) goals = goals.filter((g) => g.status === input.status);
      if (input.priority) goals = goals.filter((g) => g.priority === input.priority);
      return {
        totalGoals: goals.length,
        averageProgress:
          goals.length > 0
            ? Math.round(goals.reduce((s, g) => s + g.progress, 0) / goals.length)
            : 0,
        goals,
      };
    }

    case "get_goal_progress": {
      const goalId = input.goalId as string;
      const goal = MOCK_GOALS.find((g) => g.id === goalId);
      if (!goal) throw new Error(`Goal ${goalId} not found`);
      const history = MOCK_PROGRESS.filter((p) => p.goalId === goalId);
      const tasks = MOCK_TASKS.filter((t) => t.goalId === goalId);
      return { goal, progressHistory: history, milestones: goal.milestones, tasks };
    }

    case "recommend_learning_path": {
      const goalId = input.goalId as string;
      const goal = MOCK_GOALS.find((g) => g.id === goalId);
      if (!goal) throw new Error(`Goal ${goalId} not found`);
      const path = MOCK_LEARNING_PATHS.find((lp) => lp.goalId === goalId);
      return {
        goal: { id: goal.id, title: goal.title, progress: goal.progress },
        skillLevel: input.skillLevel ?? "intermediate",
        availableHoursPerWeek: input.availableHoursPerWeek ?? 10,
        ...(path ?? {
          phase: "Foundation Building",
          estimatedWeeks: 8,
          recommendation: `Consistent daily practice for "${goal.title}" will accelerate your ${goal.progress}% progress.`,
          resources: [],
        }),
      };
    }

    case "generate_weekly_plan": {
      const totalHours = (input.totalHours as number) ?? 15;
      let tasks = MOCK_TASKS.filter((t) => t.status !== "done");
      if (input.goalId) tasks = tasks.filter((t) => t.goalId === input.goalId);
      const priorityOrder: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 };
      const sorted = tasks
        .sort((a, b) => (priorityOrder[a.priority] ?? 3) - (priorityOrder[b.priority] ?? 3))
        .slice(0, 5);
      const estimated = sorted.reduce((s, t) => s + t.estimatedHours, 0);
      return {
        weekOf: input.weekStartDate ?? new Date().toISOString().split("T")[0],
        availableHours: totalHours,
        estimatedHours: estimated,
        utilizationPercent: Math.min(100, Math.round((estimated / totalHours) * 100)),
        prioritizedTasks: sorted,
        tips: [
          "Block your mornings for deep work on high-priority tasks",
          "Use Pomodoro technique: 25 min focus, 5 min break",
          "Review goals every Friday and plan the next week",
        ],
      };
    }

    case "create_followup_task": {
      const goalId = input.goalId as string;
      const goal = MOCK_GOALS.find((g) => g.id === goalId);
      if (!goal) throw new Error(`Goal ${goalId} not found`);
      const task: Task = {
        id: `t_${Date.now()}`,
        goalId,
        title: input.title as string,
        description: (input.description as string) ?? "",
        status: "todo",
        priority: (input.priority as Task["priority"]) ?? "medium",
        dueDate:
          (input.dueDate as string) ??
          new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0],
        estimatedHours: (input.estimatedHours as number) ?? 2,
        createdAt: new Date().toISOString().split("T")[0],
      };
      return { success: true, task, goal: { id: goal.id, title: goal.title } };
    }

    default:
      throw new Error(`Unknown tool: ${tool}`);
  }
}
