"use client";

import { useState } from "react";
import { Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/layout/PageHeader";
import { GoalCard } from "@/components/goals/GoalCard";
import { MOCK_GOALS } from "@/lib/mock-data";
import { CATEGORY_CONFIG, STATUS_CONFIG } from "@/lib/constants";
import { GoalCategory, GoalStatus } from "@/types";

const ALL = "all";

export default function GoalsPage() {
  const [categoryFilter, setCategoryFilter] = useState<GoalCategory | "all">(ALL);
  const [statusFilter, setStatusFilter] = useState<GoalStatus | "all">(ALL);

  const filtered = MOCK_GOALS.filter((g) => {
    if (categoryFilter !== ALL && g.category !== categoryFilter) return false;
    if (statusFilter !== ALL && g.status !== statusFilter) return false;
    return true;
  });

  return (
    <div>
      <PageHeader
        title="Goals"
        description="Browse, filter, and track all your personal and professional goals."
        badge={`${MOCK_GOALS.length} goals`}
      />

      {/* Filters */}
      <div className="flex items-center gap-6 mb-6">
        <div className="flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs font-medium text-slate-500">Category:</span>
          <div className="flex gap-1">
            <button
              onClick={() => setCategoryFilter(ALL)}
              className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${categoryFilter === ALL ? "bg-slate-800 text-white border-slate-800" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
            >
              All
            </button>
            {(Object.keys(CATEGORY_CONFIG) as GoalCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat === categoryFilter ? ALL : cat)}
                className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${categoryFilter === cat ? `${CATEGORY_CONFIG[cat].bg} ${CATEGORY_CONFIG[cat].color} border-transparent` : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
              >
                {CATEGORY_CONFIG[cat].icon} {CATEGORY_CONFIG[cat].label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500">Status:</span>
          <div className="flex gap-1">
            <button
              onClick={() => setStatusFilter(ALL)}
              className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${statusFilter === ALL ? "bg-slate-800 text-white border-slate-800" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
            >
              All
            </button>
            {(Object.keys(STATUS_CONFIG) as GoalStatus[]).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st === statusFilter ? ALL : st)}
                className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${statusFilter === st ? "bg-slate-800 text-white border-slate-800" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
              >
                {STATUS_CONFIG[st].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <p className="text-sm">No goals match the selected filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {filtered.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      )}
    </div>
  );
}
