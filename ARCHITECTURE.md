# MCP Goal Assistant — Architecture

## Overview

A production-quality POC demonstrating **Model Context Protocol (MCP)** integrated with a **Next.js 16 App Router** application. The system exposes a custom MCP Server with typed tools and resources, consumed by both an API layer and an interactive UI playground.

---

## Project Structure

```
mcp-goal-assistant/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── layout.tsx                # Root layout (Sidebar, TooltipProvider)
│   │   ├── page.tsx                  # Dashboard — stats, charts, goal grid
│   │   ├── inspector/
│   │   │   └── page.tsx              # MCP Inspector — tools, resources, history
│   │   ├── goals/
│   │   │   ├── page.tsx              # Goals list with category/status filters
│   │   │   └── [id]/
│   │   │       └── page.tsx          # Goal detail — timeline, milestones, tasks
│   │   ├── playground/
│   │   │   └── page.tsx              # MCP Playground — chat + execution monitor
│   │   └── api/
│   │       ├── goals/route.ts        # GET /api/goals
│   │       ├── tasks/route.ts        # GET/POST /api/tasks
│   │       ├── progress/route.ts     # GET /api/progress
│   │       ├── learning/route.ts     # GET /api/learning
│   │       └── mcp/execute/route.ts  # POST /api/mcp/execute
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx           # Navigation sidebar
│   │   │   └── PageHeader.tsx        # Reusable page header
│   │   ├── goals/
│   │   │   └── GoalCard.tsx          # Goal summary card
│   │   └── charts/
│   │       ├── ProgressTrendChart.tsx
│   │       ├── ToolUsageChart.tsx
│   │       └── ResourceAccessChart.tsx
│   ├── lib/
│   │   ├── mcp-server.ts             # Custom MCP Server (tools + resources)
│   │   ├── mock-data.ts              # All mock data
│   │   └── constants.ts             # UI config, color helpers, formatters
│   └── types/
│       └── index.ts                  # All TypeScript domain + MCP types
├── ARCHITECTURE.md
└── package.json
```

---

## MCP Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    Next.js Application                    │
│                                                           │
│  ┌─────────────┐     ┌─────────────────────────────────┐ │
│  │  UI Pages   │     │        API Routes                │ │
│  │             │     │                                  │ │
│  │  Dashboard  │     │  /api/goals      (REST)          │ │
│  │  Inspector  │     │  /api/tasks      (REST)          │ │
│  │  Goals      │────▶│  /api/progress   (REST)          │ │
│  │  Playground │     │  /api/learning   (REST)          │ │
│  └─────────────┘     │  /api/mcp/execute  ◀────────────┐│ │
│                      └─────────────┬────────────────────┘│ │
│                                    │                       │
│                      ┌─────────────▼────────────────────┐ │
│                      │       MCP Server (lib)            │ │
│                      │                                   │ │
│                      │  createMCPServer()                │ │
│                      │  ├── .tool("get_goals", …)        │ │
│                      │  ├── .tool("get_goal_progress",…) │ │
│                      │  ├── .tool("recommend_learning_…) │ │
│                      │  ├── .tool("generate_weekly_…")   │ │
│                      │  ├── .tool("create_followup_…")   │ │
│                      │  ├── .resource("resource://goals") │ │
│                      │  ├── .resource("resource://tasks") │ │
│                      │  └── .resource("resource://…paths")│ │
│                      └─────────────┬────────────────────┘ │
│                                    │                        │
│                      ┌─────────────▼────────────────────┐  │
│                      │       Mock Data Store             │  │
│                      │  MOCK_GOALS, MOCK_TASKS,          │  │
│                      │  MOCK_PROGRESS, MOCK_LEARNING_…   │  │
│                      └──────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

---

## MCP Tool Definitions

| Tool Name | Description | Key Inputs |
|---|---|---|
| `get_goals` | Retrieve goals with optional filters | `category?`, `status?`, `priority?` |
| `get_goal_progress` | Progress entries + trend for a goal | `goalId`, `limit?` |
| `recommend_learning_path` | AI-style learning path recommendation | `goalId`, `difficulty?` |
| `generate_weekly_plan` | Weekly schedule for a goal | `goalId`, `hoursPerWeek`, `startDate?` |
| `create_followup_task` | Create a new task for a goal | `goalId`, `title`, `priority?`, `dueDate?` |

## MCP Resource URIs

| URI | Description | MIME Type |
|---|---|---|
| `resource://goals` | All goals as JSON | `application/json` |
| `resource://tasks` | All tasks as JSON | `application/json` |
| `resource://learning-paths` | Learning paths catalogue | `application/json` |

---

## Request Flow: Playground → MCP Tool Execution

```
User (Playground UI)
      │
      │  Click preset query / "Send"
      ▼
POST /api/mcp/execute
  { toolName: "get_goals", input: { category: "career" } }
      │
      │  Zod validation (ExecuteSchema)
      ▼
createMCPServer()         ← @modelcontextprotocol/sdk McpServer
      │
      │  tool.execute(input)
      ▼
Mock Data Store           ← lib/mock-data.ts
      │
      │  Filtered & formatted result
      ▼
MCPToolExecution object   ← { id, toolName, input, output, status, latencyMs }
      │
      │  JSON response
      ▼
Playground UI
  ├── Chat bubble with summary
  └── Tool Execution Monitor (5-step stepper)
         Step 1: User Query Received
         Step 2: MCP Tool Invoked      (input JSON)
         Step 3: Mock API Request      (latency)
         Step 4: Response Received     (output JSON)
         Step 5: Final Result          (status)
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.2.9 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (Radix UI primitives) |
| MCP SDK | @modelcontextprotocol/sdk |
| Validation | Zod |
| Charts | Recharts |
| Icons | lucide-react |
| Fonts | Geist (next/font/google) |

---

## Key Design Decisions

1. **MCP Server as a library** — `createMCPServer()` returns an in-process `McpServer` instance used directly by the Next.js API route. No separate server process needed for the POC.

2. **`/api/mcp/execute` as the bridge** — The Playground POSTs to this single endpoint, which invokes the correct MCP tool handler and returns a structured `MCPToolExecution` object with timing data.

3. **Mock data layer** — All data lives in `lib/mock-data.ts`. Zero external DB dependencies keep the POC self-contained and instantly runnable.

4. **Client-component isolation** — Pages that need interactivity (`"use client"`) are at the leaf level. Layout and sidebar are server components. Chart components are explicitly `"use client"` due to Recharts.

5. **Zod at the boundary** — All MCP tool inputs and the `/api/mcp/execute` request are validated with Zod schemas before reaching business logic.
