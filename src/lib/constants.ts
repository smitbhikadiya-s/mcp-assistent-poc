import { cn } from "@/lib/utils";
import type { GoalCategory, GoalStatus, Priority, TaskStatus } from "@/types";

// ─── Category ─────────────────────────────────────────────────────────────────

export const CATEGORY_CONFIG: Record<
  GoalCategory,
  { label: string; color: string; bg: string; icon: string }
> = {
  career: { label: "Career", color: "text-blue-600", bg: "bg-blue-100", icon: "💼" },
  health: { label: "Health", color: "text-green-600", bg: "bg-green-100", icon: "🏃" },
  learning: { label: "Learning", color: "text-purple-600", bg: "bg-purple-100", icon: "📚" },
  finance: { label: "Finance", color: "text-yellow-600", bg: "bg-yellow-100", icon: "💰" },
  personal: { label: "Personal", color: "text-pink-600", bg: "bg-pink-100", icon: "✨" },
};

// ─── Status ───────────────────────────────────────────────────────────────────

export const STATUS_CONFIG: Record<
  GoalStatus,
  { label: string; color: string; dot: string }
> = {
  not_started: { label: "Not Started", color: "text-slate-500", dot: "bg-slate-400" },
  in_progress: { label: "In Progress", color: "text-blue-600", dot: "bg-blue-500" },
  completed: { label: "Completed", color: "text-green-600", dot: "bg-green-500" },
  paused: { label: "Paused", color: "text-yellow-600", dot: "bg-yellow-500" },
};

// ─── Priority ─────────────────────────────────────────────────────────────────

export const PRIORITY_CONFIG: Record<
  Priority,
  { label: string; color: string; bg: string }
> = {
  low: { label: "Low", color: "text-slate-500", bg: "bg-slate-100" },
  medium: { label: "Medium", color: "text-blue-600", bg: "bg-blue-100" },
  high: { label: "High", color: "text-orange-600", bg: "bg-orange-100" },
  critical: { label: "Critical", color: "text-red-600", bg: "bg-red-100" },
};

// ─── Task Status ──────────────────────────────────────────────────────────────

export const TASK_STATUS_CONFIG: Record<
  TaskStatus,
  { label: string; color: string; bg: string }
> = {
  todo: { label: "To Do", color: "text-slate-600", bg: "bg-slate-100" },
  in_progress: { label: "In Progress", color: "text-blue-600", bg: "bg-blue-100" },
  done: { label: "Done", color: "text-green-600", bg: "bg-green-100" },
  blocked: { label: "Blocked", color: "text-red-600", bg: "bg-red-100" },
};

// ─── Chart Colors ─────────────────────────────────────────────────────────────

export const CHART_COLORS = [
  "#6366f1", // indigo
  "#10b981", // emerald
  "#f59e0b", // amber
  "#ef4444", // red
  "#8b5cf6", // violet
  "#06b6d4", // cyan
];

// ─── Progress Color ───────────────────────────────────────────────────────────

export function progressColor(value: number): string {
  if (value >= 80) return "text-green-600";
  if (value >= 50) return "text-blue-600";
  if (value >= 25) return "text-yellow-600";
  return "text-red-500";
}

export function progressBg(value: number): string {
  if (value >= 80) return "bg-green-500";
  if (value >= 50) return "bg-blue-500";
  if (value >= 25) return "bg-yellow-500";
  return "bg-red-500";
}

// ─── Formatting ───────────────────────────────────────────────────────────────

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffDays = Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return `${Math.abs(diffDays)}d overdue`;
  if (diffDays === 0) return "Due today";
  if (diffDays === 1) return "Due tomorrow";
  if (diffDays <= 7) return `Due in ${diffDays}d`;
  if (diffDays <= 30) return `Due in ${Math.round(diffDays / 7)}w`;
  return `Due ${formatDate(dateStr)}`;
}

export function cn2(...inputs: Parameters<typeof cn>) {
  return cn(...inputs);
}
