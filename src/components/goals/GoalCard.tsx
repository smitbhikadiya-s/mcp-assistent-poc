"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Clock, Circle } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  CATEGORY_CONFIG,
  STATUS_CONFIG,
  PRIORITY_CONFIG,
  progressColor,
  formatRelativeDate,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Goal } from "@/types";

interface GoalCardProps {
  goal: Goal;
  compact?: boolean;
}

export function GoalCard({ goal, compact = false }: GoalCardProps) {
  const router = useRouter();
  const category = CATEGORY_CONFIG[goal.category];
  const status = STATUS_CONFIG[goal.status];
  const priority = PRIORITY_CONFIG[goal.priority];

  const completedMilestones = goal.milestones.filter((m) => m.completed).length;

  return (
    <Card
      className="group hover:shadow-md transition-all border-slate-200 hover:border-indigo-200 cursor-pointer"
      onClick={() => router.push(`/goals/${goal.id}`)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span
              className={cn(
                "inline-flex items-center justify-center w-7 h-7 rounded-md text-base shrink-0",
                category.bg
              )}
            >
              {category.icon}
            </span>
            <div className="min-w-0">
              <h3 className="font-semibold text-slate-900 text-sm leading-tight truncate">
                {goal.title}
              </h3>
              {!compact && (
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{goal.description}</p>
              )}
            </div>
          </div>
          <Link
            href={`/goals/${goal.id}`}
            className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <ArrowUpRight className="w-4 h-4 text-slate-400 hover:text-indigo-600" />
          </Link>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Progress bar */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-slate-500">Progress</span>
            <span className={cn("text-sm font-bold", progressColor(goal.progress))}>
              {goal.progress}%
            </span>
          </div>
          <Progress value={goal.progress} className="h-1.5" />
        </div>

        {/* Meta row */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            {/* Status */}
            <div className="flex items-center gap-1">
              <span className={cn("w-1.5 h-1.5 rounded-full", status.dot)} />
              <span className={cn("font-medium", status.color)}>{status.label}</span>
            </div>
            {/* Priority */}
            <span className={cn("px-1.5 py-0.5 rounded text-xs font-medium", priority.bg, priority.color)}>
              {priority.label}
            </span>
          </div>
          <span className="text-slate-400">{formatRelativeDate(goal.targetDate)}</span>
        </div>

        {/* Milestones */}
        {!compact && goal.milestones.length > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            {completedMilestones === goal.milestones.length ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
            ) : (
              <Clock className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span>
              {completedMilestones}/{goal.milestones.length} milestones
            </span>
            {/* Visual mini-milestones */}
            <div className="flex gap-0.5 ml-auto">
              {goal.milestones.map((m) => (
                <span
                  key={m.id}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    m.completed ? "bg-green-500" : "bg-slate-200"
                  )}
                />
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {!compact && goal.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {goal.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-xs"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
