import { McpServer, ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  MOCK_GOALS,
  MOCK_TASKS,
  MOCK_PROGRESS,
  MOCK_LEARNING_PATHS,
} from "@/lib/mock-data";
import type { Task } from "@/types";

// ─── Create MCP Server ────────────────────────────────────────────────────────

export function createMCPServer(): McpServer {
  const server = new McpServer({
    name: "mcp-goal-assistant",
    version: "1.0.0",
  });

  // ─── Resources ──────────────────────────────────────────────────────────────

  server.resource(
    "goals",
    "resource://goals",
    { description: "All user goals with metadata, milestones, and progress", mimeType: "application/json" },
    async () => ({
      contents: [
        {
          uri: "resource://goals",
          mimeType: "application/json",
          text: JSON.stringify(MOCK_GOALS, null, 2),
        },
      ],
    })
  );

  server.resource(
    "learning-paths",
    "resource://learning-paths",
    { description: "Curated learning paths mapped to goals", mimeType: "application/json" },
    async () => ({
      contents: [
        {
          uri: "resource://learning-paths",
          mimeType: "application/json",
          text: JSON.stringify(MOCK_LEARNING_PATHS, null, 2),
        },
      ],
    })
  );

  server.resource(
    "tasks",
    "resource://tasks",
    { description: "All tasks with status and priority metadata", mimeType: "application/json" },
    async () => ({
      contents: [
        {
          uri: "resource://tasks",
          mimeType: "application/json",
          text: JSON.stringify(MOCK_TASKS, null, 2),
        },
      ],
    })
  );

  // ─── Tool: get_goals ─────────────────────────────────────────────────────────

  server.tool(
    "get_goals",
    "Fetch all goals or filter by category, status, or priority",
    {
      category: z
        .enum(["career", "health", "learning", "finance", "personal"])
        .optional()
        .describe("Filter by goal category"),
      status: z
        .enum(["not_started", "in_progress", "completed", "paused"])
        .optional()
        .describe("Filter by goal status"),
      priority: z
        .enum(["low", "medium", "high", "critical"])
        .optional()
        .describe("Filter by priority level"),
    },
    async ({ category, status, priority }) => {
      console.log(`[MCP Tool] ▶ get_goals called — filters: category=${category ?? "any"}, status=${status ?? "any"}, priority=${priority ?? "any"}`);
      let goals = [...MOCK_GOALS];

      if (category) goals = goals.filter((g) => g.category === category);
      if (status) goals = goals.filter((g) => g.status === status);
      if (priority) goals = goals.filter((g) => g.priority === priority);

      const summary = {
        totalGoals: goals.length,
        averageProgress:
          goals.length > 0
            ? Math.round(goals.reduce((sum, g) => sum + g.progress, 0) / goals.length)
            : 0,
        goals,
      };

      console.log(`[MCP Tool] ◀ get_goals returning ${goals.length} goals (avg progress: ${summary.averageProgress}%)`);
      return {
        content: [{ type: "text" as const, text: JSON.stringify(summary, null, 2) }],
      };
    }
  );

  // ─── Tool: get_goal_progress ──────────────────────────────────────────────────

  server.tool(
    "get_goal_progress",
    "Retrieve detailed progress history for a specific goal",
    {
      goalId: z.string().describe("The unique identifier of the goal"),
      fromDate: z.string().optional().describe("Start date (ISO format) for filtering history"),
      toDate: z.string().optional().describe("End date (ISO format) for filtering history"),
    },
    async ({ goalId, fromDate, toDate }) => {
      console.log(`[MCP Tool] ▶ get_goal_progress called — goalId=${goalId}, from=${fromDate ?? "any"}, to=${toDate ?? "any"}`);
      const goal = MOCK_GOALS.find((g) => g.id === goalId);
      if (!goal) {
        return {
          content: [{ type: "text" as const, text: JSON.stringify({ error: `Goal ${goalId} not found` }) }],
          isError: true,
        };
      }

      let history = MOCK_PROGRESS.filter((p) => p.goalId === goalId);

      if (fromDate) history = history.filter((p) => p.date >= fromDate);
      if (toDate) history = history.filter((p) => p.date <= toDate);

      const tasks = MOCK_TASKS.filter((t) => t.goalId === goalId);

      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                goal,
                progressHistory: history,
                milestones: goal.milestones,
                tasks: {
                  total: tasks.length,
                  completed: tasks.filter((t) => t.status === "done").length,
                  inProgress: tasks.filter((t) => t.status === "in_progress").length,
                  items: tasks,
                },
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  // ─── Tool: recommend_learning_path ────────────────────────────────────────────

  server.tool(
    "recommend_learning_path",
    "Generate a personalized learning path recommendation for a goal",
    {
      goalId: z.string().describe("The goal to generate recommendations for"),
      skillLevel: z
        .enum(["beginner", "intermediate", "advanced"])
        .optional()
        .default("intermediate")
        .describe("Current skill level for this goal"),
      availableHoursPerWeek: z
        .number()
        .min(1)
        .max(40)
        .optional()
        .default(10)
        .describe("Hours available per week to dedicate to this goal"),
    },
    async ({ goalId, skillLevel, availableHoursPerWeek }) => {
      console.log(`[MCP Tool] ▶ recommend_learning_path called — goalId=${goalId}, skillLevel=${skillLevel}, hours/week=${availableHoursPerWeek}`);
      const goal = MOCK_GOALS.find((g) => g.id === goalId);
      if (!goal) {
        return {
          content: [{ type: "text" as const, text: JSON.stringify({ error: `Goal ${goalId} not found` }) }],
          isError: true,
        };
      }

      const learningPath = MOCK_LEARNING_PATHS.find((lp) => lp.goalId === goalId);

      const filteredResources = learningPath?.resources.filter(
        (r) => r.difficulty === skillLevel || skillLevel === "advanced"
      );

      const recommendation = {
        goal: { id: goal.id, title: goal.title, currentProgress: goal.progress },
        skillLevel,
        availableHoursPerWeek,
        estimatedCompletionWeeks: learningPath?.estimatedWeeks ?? 8,
        phase: learningPath?.phase ?? "Foundation Building",
        recommendation:
          learningPath?.recommendation ??
          `Based on your ${goal.category} goal "${goal.title}" at ${goal.progress}% completion, focus on consistent daily practice and milestone-based learning.`,
        resources: filteredResources ?? [],
        weeklySchedule: generateWeeklySchedule(availableHoursPerWeek),
      };

      return {
        content: [{ type: "text" as const, text: JSON.stringify(recommendation, null, 2) }],
      };
    }
  );

  // ─── Tool: generate_weekly_plan ───────────────────────────────────────────────

  server.tool(
    "generate_weekly_plan",
    "Create a structured weekly action plan with prioritized tasks",
    {
      goalId: z.string().optional().describe("Scope plan to a specific goal (optional)"),
      weekStartDate: z
        .string()
        .optional()
        .describe("Week start date in ISO format (defaults to current week)"),
      totalHours: z
        .number()
        .min(1)
        .max(40)
        .optional()
        .default(15)
        .describe("Total hours available for the week"),
    },
    async ({ goalId, weekStartDate, totalHours }) => {
      console.log(`[MCP Tool] ▶ generate_weekly_plan called — goalId=${goalId ?? "all"}, weekStart=${weekStartDate ?? "current"}, totalHours=${totalHours}`);
      const weekStart = weekStartDate ?? new Date().toISOString().split("T")[0];

      let tasks = MOCK_TASKS.filter((t) => t.status !== "done");
      if (goalId) tasks = tasks.filter((t) => t.goalId === goalId);

      // Sort by priority
      const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
      tasks = tasks
        .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
        .slice(0, 6);

      const totalEstimated = tasks.reduce((sum, t) => sum + t.estimatedHours, 0);

      const goals = goalId
        ? MOCK_GOALS.filter((g) => g.id === goalId)
        : MOCK_GOALS.filter((g) => g.status === "in_progress");

      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                weekOf: weekStart,
                availableHours: totalHours,
                estimatedHours: totalEstimated,
                utilizationPercent: Math.min(100, Math.round((totalEstimated / (totalHours ?? 15)) * 100)),
                activeGoals: goals.map((g) => ({ id: g.id, title: g.title, progress: g.progress })),
                prioritizedTasks: tasks,
                dailyBreakdown: generateDailyBreakdown(tasks, weekStart),
                tips: [
                  "Schedule high-priority tasks during your peak energy hours",
                  "Block 2-hour deep work sessions for complex tasks",
                  "Review progress every Friday and adjust next week's plan",
                ],
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  // ─── Tool: create_followup_task ───────────────────────────────────────────────

  server.tool(
    "create_followup_task",
    "Create a follow-up task for a specific goal with full metadata",
    {
      goalId: z.string().describe("The goal this task belongs to"),
      title: z.string().max(200).describe("Task title"),
      description: z.string().optional().describe("Detailed task description"),
      priority: z
        .enum(["low", "medium", "high", "critical"])
        .optional()
        .default("medium")
        .describe("Task priority level"),
      dueDate: z.string().optional().describe("Due date in ISO format"),
      estimatedHours: z
        .number()
        .min(0.5)
        .optional()
        .default(2)
        .describe("Estimated hours to complete"),
    },
    async ({ goalId, title, description, priority, dueDate, estimatedHours }) => {
      console.log(`[MCP Tool] ▶ create_followup_task called — goalId=${goalId}, title="${title}", priority=${priority}`);
      const goal = MOCK_GOALS.find((g) => g.id === goalId);
      if (!goal) {
        return {
          content: [{ type: "text" as const, text: JSON.stringify({ error: `Goal ${goalId} not found` }) }],
          isError: true,
        };
      }

      const newTask: Task = {
        id: `t_${Date.now()}`,
        goalId,
        title,
        description: description ?? "",
        status: "todo",
        priority: priority ?? "medium",
        dueDate: dueDate ?? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        estimatedHours: estimatedHours ?? 2,
        createdAt: new Date().toISOString().split("T")[0],
      };

      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                success: true,
                task: newTask,
                goal: { id: goal.id, title: goal.title },
                message: `Task "${title}" created successfully for goal "${goal.title}"`,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  return server;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generateWeeklySchedule(hoursPerWeek: number): Record<string, number> {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const hoursPerDay = hoursPerWeek / 5;
  return Object.fromEntries(
    days.map((day) => [
      day,
      ["Saturday", "Sunday"].includes(day) ? 0 : Math.round(hoursPerDay * 10) / 10,
    ])
  );
}

function generateDailyBreakdown(tasks: Task[], weekStart: string): Record<string, Task[]> {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const breakdown: Record<string, Task[]> = {};
  const startDate = new Date(weekStart);

  days.forEach((day, index) => {
    const dayDate = new Date(startDate);
    dayDate.setDate(startDate.getDate() + index);
    const dateStr = dayDate.toISOString().split("T")[0];
    breakdown[`${day} (${dateStr})`] = tasks.slice(index * 1, index * 1 + 1);
  });

  return breakdown;
}
