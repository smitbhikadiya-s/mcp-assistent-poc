"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  Target,
  Zap,
  BrainCircuit,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    href: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "Goals overview & metrics",
  },
  {
    href: "/inspector",
    label: "MCP Inspector",
    icon: Search,
    description: "Tools & resources registry",
  },
  {
    href: "/goals",
    label: "Goal Details",
    icon: Target,
    description: "Deep dive into each goal",
  },
  {
    href: "/playground",
    label: "MCP Playground",
    icon: Zap,
    description: "Interactive tool execution",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-slate-200 bg-white flex flex-col h-screen sticky top-0">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <BrainCircuit className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-semibold text-slate-900 text-sm leading-none">MCP Goal</p>
            <p className="text-xs text-slate-500 mt-0.5">Assistant</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group",
                isActive
                  ? "bg-indigo-50 text-indigo-700 font-medium"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon
                className={cn(
                  "w-4 h-4 shrink-0",
                  isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"
                )}
              />
              <span className="flex-1">{item.label}</span>
              {isActive && <ChevronRight className="w-3 h-3 text-indigo-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer badge */}
      <div className="px-4 py-4 border-t border-slate-200">
        <div className="rounded-lg bg-indigo-50 border border-indigo-200 p-3">
          <p className="text-xs font-medium text-indigo-700">MCP Protocol</p>
          <p className="text-xs text-indigo-500 mt-0.5">5 tools · 3 resources</p>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-green-600">Server active</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
