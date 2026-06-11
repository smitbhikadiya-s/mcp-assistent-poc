# MCP Goal Assistant

## Table of Contents
1. [About the Project](#about-the-project)
2. [Features](#features)
3. [Technologies Used](#technologies-used)
4. [How MCP Works Here](#how-mcp-works-here)
5. [Getting Started](#getting-started)
6. [Project Structure](#project-structure)
7. [API Reference](#api-reference)
8. [Usage](#usage)
9. [License](#license)

---

## About the Project

**MCP Goal Assistant** is a **Proof of Concept (POC)** built with Next.js 16 to demonstrate how a custom [Model Context Protocol (MCP)](https://modelcontextprotocol.io) server integrates with a modern React UI and exposes tools directly to AI agents like GitHub Copilot.

- Users can track personal goals across categories: career, health, learning, finance, and personal.
- An embedded **custom MCP server** exposes 5 tools and 3 resources over HTTP using the `@modelcontextprotocol/sdk`.
- **GitHub Copilot** (or any MCP-compatible AI client) can connect to `http://localhost:3000/api/mcp` and call tools natively via JSON-RPC 2.0.
- A **live MCP Playground** lets users execute tools interactively and visualize the full request/response flow with a step-by-step execution monitor.
- An **MCP Inspector** page browses all registered tools, resources, schemas, and execution history.

---

## Features

- **Custom MCP Server** with 5 tools and 3 resources registered via `McpServer` from the official SDK.
- **HTTP MCP Transport** using `WebStandardStreamableHTTPServerTransport` — works natively with Next.js App Router (no Express required).
- **Copilot Integration** via `.vscode/mcp.json` — register the server once and Copilot calls your tools automatically.
- **Interactive Playground** with preset queries, live tool execution, and a 5-step execution monitor (latency per step).
- **MCP Inspector** showing tool schemas, resource URIs, parameter definitions, and execution history with request/response viewer.
- **Dashboard** with progress charts (Recharts), goal cards, tool usage stats, and resource access metrics.
- **Goal Detail** pages with milestone timelines, task lists, learning path recommendations, and progress trends.
- **Strict TypeScript** throughout — all MCP tool inputs/outputs are fully typed.
- **shadcn/ui + Tailwind CSS v4** for a consistent, accessible component system.

---

## Technologies Used

| Layer | Technology |
|---|---|
| Framework | Next.js 16.2.9 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| MCP SDK | `@modelcontextprotocol/sdk` v1.29+ |
| Input Validation | Zod v4 |
| UI Components | shadcn/ui (Button, Card, Badge, Tabs, Progress, etc.) |
| CSS Framework | Tailwind CSS v4 |
| Charts | Recharts |
| Icons | lucide-react |
| Runtime | Node.js 18+ |

---

## How MCP Works Here

```
GitHub Copilot / PowerShell / Any MCP Client
        │
        │  POST http://localhost:3000/api/mcp
        │  { "jsonrpc": "2.0", "method": "tools/call",
        │    "params": { "name": "get_goals", "arguments": { "category": "career" } } }
        ▼
src/app/api/mcp/route.ts          ← HTTP entry point
        │
        │  1. createMCPServer()   ← loads src/lib/mcp-server.ts
        │  2. WebStandardStreamableHTTPServerTransport (stateless, JSON mode)
        │  3. server.connect(transport)
        │  4. transport.handleRequest(req)  ← routes JSON-RPC to the right tool
        ▼
src/lib/mcp-server.ts             ← tool handler runs here
        │
        │  filters MOCK_GOALS, builds response
        ▼
{ "jsonrpc": "2.0", "result": { "content": [...] } }
```

### MCP Tools (5 total)

| Tool | Description | Key Inputs |
|---|---|---|
| `get_goals` | Fetch all goals or filter | `category`, `status`, `priority` |
| `get_goal_progress` | Detailed progress history for a goal | `goalId`, `fromDate`, `toDate` |
| `recommend_learning_path` | Personalized learning path for a goal | `goalId`, `skillLevel`, `availableHoursPerWeek` |
| `generate_weekly_plan` | Structured weekly action plan | `goalId`, `weekStartDate`, `totalHours` |
| `create_followup_task` | Create a new task for a goal | `goalId`, `title`, `priority`, `dueDate` |

### MCP Resources (3 total)

| URI | Description |
|---|---|
| `resource://goals` | All goals with milestones and metadata |
| `resource://tasks` | All tasks with status and priority |
| `resource://learning-paths` | Curated learning paths mapped to goals |

### Connecting Copilot
`.vscode/mcp.json` is already configured:
```json
{
  "servers": {
    "goal-assistant": {
      "type": "http",
      "url": "http://localhost:3000/api/mcp"
    }
  }
}
```
Start the dev server, enable `goal-assistant` in Copilot's MCP panel, then ask:
> *"What are my in-progress career goals?"* — Copilot calls `get_goals` automatically.

---

## Getting Started

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm

### Installation

1. Navigate to the project directory:
    ```bash
    cd mcp-goal-assistant
    ```
2. Install dependencies:
    ```bash
    npm install
    ```

### Running the Project

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Testing the MCP Endpoint Directly

```powershell
$body = '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_goals","arguments":{}}}'
$headers = @{ "Content-Type" = "application/json"; "Accept" = "application/json, text/event-stream" }
Invoke-RestMethod -Uri "http://localhost:3000/api/mcp" -Method POST -Headers $headers -Body $body
```

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                  # Dashboard — stats, charts, goal grid
│   ├── layout.tsx                # Root layout with Sidebar
│   ├── goals/
│   │   ├── page.tsx              # Goals list with category/status filters
│   │   └── [id]/page.tsx         # Goal detail — milestones, tasks, learning path
│   ├── inspector/page.tsx        # MCP Inspector — tools, resources, execution history
│   ├── playground/page.tsx       # MCP Playground — chat UI + execution monitor
│   └── api/
│       ├── mcp/
│       │   ├── route.ts          # ← MCP HTTP transport endpoint (JSON-RPC 2.0)
│       │   └── execute/route.ts  # REST endpoint used by the Playground UI
│       ├── goals/route.ts        # GET /api/goals
│       ├── tasks/route.ts        # GET /api/tasks
│       └── progress/route.ts     # GET /api/progress
├── lib/
│   ├── mcp-server.ts             # ← Custom MCP server (5 tools, 3 resources)
│   ├── mock-data.ts              # All mock data (goals, tasks, progress, learning paths)
│   └── constants.ts              # UI config, color maps, formatters
├── components/
│   ├── layout/                   # Sidebar, PageHeader
│   ├── goals/                    # GoalCard
│   └── charts/                   # ProgressTrendChart, ToolUsageChart, ResourceAccessChart
└── types/
    └── index.ts                  # All TypeScript types (Goal, Task, MCPTool, etc.)

.vscode/
└── mcp.json                      # Copilot MCP server registration
```

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `POST` / `GET` | `/api/mcp` | MCP JSON-RPC 2.0 endpoint (tools + resources) |
| `POST` | `/api/mcp/execute` | REST endpoint for Playground UI tool execution |
| `GET` | `/api/goals` | Fetch all goals (optional `?status=` filter) |
| `GET` | `/api/tasks` | Fetch all tasks (optional `?goalId=` filter) |
| `GET` | `/api/progress` | Fetch progress entries with trend data |

---

## Usage

| Command | Description |
|---|---|
| `npm run dev` | Start development server at `http://localhost:3000` |
| `npm run build` | Create production build |
| `npm run lint` | Run ESLint |

---

## License

This project is licensed under the [MIT License](LICENSE).
