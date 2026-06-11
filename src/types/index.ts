// ─── Domain Types ────────────────────────────────────────────────────────────

export type GoalStatus = "not_started" | "in_progress" | "completed" | "paused";
export type GoalCategory =
  | "career"
  | "health"
  | "learning"
  | "finance"
  | "personal";
export type TaskStatus = "todo" | "in_progress" | "done" | "blocked";
export type Priority = "low" | "medium" | "high" | "critical";

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  status: GoalStatus;
  priority: Priority;
  progress: number; // 0–100
  targetDate: string; // ISO
  createdAt: string;
  updatedAt: string;
  tags: string[];
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string;
}

export interface Task {
  id: string;
  goalId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  dueDate: string;
  estimatedHours: number;
  completedAt?: string;
  createdAt: string;
}

export interface ProgressEntry {
  goalId: string;
  date: string;
  progress: number;
  notes: string;
}

export interface LearningResource {
  id: string;
  title: string;
  type: "video" | "article" | "book" | "course" | "podcast";
  url: string;
  duration: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  tags: string[];
  rating: number;
}

export interface LearningPath {
  goalId: string;
  goalTitle: string;
  phase: string;
  resources: LearningResource[];
  estimatedWeeks: number;
  recommendation: string;
}

// ─── MCP Types ───────────────────────────────────────────────────────────────

export type MCPToolName =
  | "get_goals"
  | "get_goal_progress"
  | "recommend_learning_path"
  | "generate_weekly_plan"
  | "create_followup_task";

export type MCPResourceUri =
  | "resource://goals"
  | "resource://learning-paths"
  | "resource://tasks";

export interface MCPTool {
  name: MCPToolName;
  description: string;
  inputSchema: Record<string, unknown>;
  category: string;
  executionCount: number;
  avgLatencyMs: number;
}

export interface MCPResource {
  uri: MCPResourceUri;
  name: string;
  description: string;
  mimeType: string;
  accessCount: number;
}

export interface MCPToolExecution {
  id: string;
  toolName: MCPToolName;
  input: Record<string, unknown>;
  output: unknown;
  latencyMs: number;
  status: "success" | "error";
  timestamp: string;
  userQuery?: string;
}

export interface MCPResourceAccess {
  id: string;
  uri: MCPResourceUri;
  timestamp: string;
  bytesRead: number;
}

export interface PlaygroundMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  toolExecutions?: MCPToolExecution[];
  resourceAccesses?: MCPResourceAccess[];
}

export interface ToolExecutionStep {
  id: string;
  type: "query" | "tool" | "api" | "response" | "result";
  label: string;
  detail: string;
  status: "pending" | "running" | "done" | "error";
  latencyMs?: number;
  timestamp: string;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  timestamp: string;
}
