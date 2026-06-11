"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Circle, Calendar, Clock, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProgressTrendChart } from "@/components/charts/ProgressTrendChart";
import { MOCK_GOALS, MOCK_TASKS, MOCK_LEARNING_PATHS } from "@/lib/mock-data";
import { CATEGORY_CONFIG, STATUS_CONFIG, PRIORITY_CONFIG, TASK_STATUS_CONFIG, formatDate, progressColor } from "@/lib/constants";

export default function GoalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const goal = MOCK_GOALS.find((g) => g.id === id);
  if (!goal) notFound();

  const tasks = MOCK_TASKS.filter((t) => t.goalId === id);
  const learningPath = MOCK_LEARNING_PATHS.find((lp) => lp.goalId === id);
  const catCfg = CATEGORY_CONFIG[goal.category];
  const statusCfg = STATUS_CONFIG[goal.status];
  const priorityCfg = PRIORITY_CONFIG[goal.priority];
  const completedMilestones = goal.milestones.filter((m) => m.completed).length;

  return (
    <div>
      <div className="mb-4">
        <Link href="/goals" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700">
          <ArrowLeft className="w-3 h-3" /> Back to Goals
        </Link>
      </div>

      <PageHeader
        title={goal.title}
        description={goal.description}
        badge={catCfg.label}
      />

      {/* Hero Stats */}
      <div className="grid grid-cols-5 gap-4 mb-8">
        <Card className="border-slate-200 col-span-2">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-medium text-slate-500">Progress</p>
              <span className={`text-sm font-bold ${progressColor(goal.progress)}`}>{goal.progress}%</span>
            </div>
            <Progress value={goal.progress} className="h-2 mb-3" />
            <div className="flex gap-3">
              <span className={`text-xs px-2 py-0.5 rounded-full bg-slate-100 ${statusCfg.color}`}>
                {statusCfg.label}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${priorityCfg.bg} ${priorityCfg.color}`}>
                {priorityCfg.label} priority
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500">Target Date</p>
            <p className="text-base font-bold text-slate-800 mt-1">{formatDate(goal.targetDate)}</p>
            <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
              <Calendar className="w-3 h-3" />
              {new Date(goal.targetDate) > new Date() ? "Upcoming" : "Overdue"}
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500">Milestones</p>
            <p className="text-base font-bold text-slate-800 mt-1">{completedMilestones}/{goal.milestones.length}</p>
            <p className="text-xs text-slate-400 mt-1">completed</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500">Active Tasks</p>
            <p className="text-base font-bold text-slate-800 mt-1">{tasks.filter((t) => t.status === "in_progress").length}/{tasks.length}</p>
            <p className="text-xs text-slate-400 mt-1">in progress</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left column */}
        <div className="col-span-2 space-y-6">
          {/* Progress Chart */}
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-slate-700">Progress Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ProgressTrendChart goalIds={[id]} />
            </CardContent>
          </Card>

          {/* Tasks */}
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-slate-700">Tasks ({tasks.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {tasks.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">No tasks yet.</p>
              ) : (
                <div className="space-y-2">
                  {tasks.map((task) => {
                    const tCfg = TASK_STATUS_CONFIG[task.status];
                    const pCfg = PRIORITY_CONFIG[task.priority];
                    return (
                      <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50">
                        <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${tCfg.bg}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-800">{task.title}</p>
                          {task.description && (
                            <p className="text-xs text-slate-500 mt-0.5 truncate">{task.description}</p>
                          )}
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className={`text-xs px-1.5 py-0.5 rounded ${tCfg.bg} ${tCfg.color}`}>{tCfg.label}</span>
                            <span className={`text-xs px-1.5 py-0.5 rounded ${pCfg.bg} ${pCfg.color}`}>{pCfg.label}</span>
                            {task.dueDate && (
                              <span className="text-xs text-slate-400 flex items-center gap-1">
                                <Clock className="w-2.5 h-2.5" />
                                {formatDate(task.dueDate)}
                              </span>
                            )}
                          </div>
                        </div>
                        {task.estimatedHours && (
                          <p className="text-xs text-slate-400 shrink-0">{task.estimatedHours}h</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Milestones */}
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-slate-700">Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {goal.milestones.map((m, i) => (
                  <div key={m.id} className="flex items-start gap-2">
                    <div className="relative flex flex-col items-center">
                      {m.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                      )}
                      {i < goal.milestones.length - 1 && (
                        <div className="w-px h-full min-h-4 bg-slate-200 mt-1" />
                      )}
                    </div>
                    <div className="pb-3 min-w-0">
                      <p className={`text-xs font-medium ${m.completed ? "text-slate-500 line-through" : "text-slate-800"}`}>
                        {m.title}
                      </p>
                      {m.dueDate && (
                        <p className="text-xs text-slate-400 mt-0.5">{formatDate(m.dueDate)}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-slate-700">Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1.5">
                {goal.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Learning Path Recommendation */}
          {learningPath && (
            <Card className="border-slate-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                  AI Recommendation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs font-semibold text-slate-700">{learningPath.goalTitle}</p>
                <p className="text-xs text-slate-500 mt-1 mb-3">{learningPath.recommendation}</p>
                <Separator className="mb-3" />
                <div className="space-y-2">
                  {learningPath.resources.slice(0, 3).map((r) => (
                    <div key={r.id} className="p-2 rounded bg-indigo-50">
                      <p className="text-xs font-medium text-indigo-700">{r.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-indigo-400">{r.type}</span>
                        <span className="text-xs text-indigo-400">·</span>
                        <span className="text-xs text-indigo-400">{r.difficulty}</span>
                        <span className="text-xs text-indigo-400">{r.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
