"use client";

import { useState } from "react";
import { Send, Bot, User, Zap, Database, CheckCircle2, Clock, AlertCircle, Loader2, ChevronDown, ChevronRight, Play } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/layout/PageHeader";
import type { MCPToolExecution } from "@/types";

interface StepData {
  id: string;
  label: string;
  description: string;
  status: "pending" | "running" | "done" | "error";
  latencyMs?: number;
  details?: unknown;
  timestamp: string;
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  execution?: MCPToolExecution;
}

// ─── Preset Queries ────────────────────────────────────────────────────────────

const PRESET_QUERIES = [
  { label: "Show Career Goals", query: "get_goals", input: { category: "career" } },
  { label: "Progress for System Design", query: "get_goal_progress", input: { goalId: "g1" } },
  { label: "Recommend Learning Path", query: "recommend_learning_path", input: { goalId: "g2", difficulty: "intermediate" } },
  { label: "Generate Weekly Plan", query: "generate_weekly_plan", input: { goalId: "g1", hoursPerWeek: 10 } },
  { label: "Create Follow-up Task", query: "create_followup_task", input: { goalId: "g3", title: "15km training run", priority: "high" } },
];

// ─── Execution Step Component ──────────────────────────────────────────────────

function StepIcon({ status }: { status: StepData["status"] }) {
  if (status === "pending") return <div className="w-4 h-4 rounded-full border-2 border-slate-300 bg-white" />;
  if (status === "running") return <Loader2 className="w-4 h-4 text-indigo-500 animate-spin" />;
  if (status === "done") return <CheckCircle2 className="w-4 h-4 text-green-500" />;
  return <AlertCircle className="w-4 h-4 text-red-500" />;
}

function ExecutionMonitor({ execution }: { execution: MCPToolExecution }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const baseTime = Date.now();
  const ts = (offsetMs: number) => new Date(baseTime + (Number.isFinite(offsetMs) ? offsetMs : 0)).toISOString();

  const steps: StepData[] = [
    {
      id: "s1",
      label: "User Query Received",
      description: `Tool: ${execution.toolName}`,
      status: "done",
      timestamp: ts(0),
    },
    {
      id: "s2",
      label: "MCP Tool Invoked",
      description: `Dispatching to ${execution.toolName} handler`,
      status: "done",
      latencyMs: Math.round(execution.latencyMs * 0.15),
      details: execution.input,
      timestamp: ts(10),
    },
    {
      id: "s3",
      label: "Mock API Request",
      description: "Fetching data from mock data store",
      status: "done",
      latencyMs: Math.round(execution.latencyMs * 0.5),
      timestamp: ts(25),
    },
    {
      id: "s4",
      label: "Response Received",
      description: "API responded successfully",
      status: "done",
      latencyMs: Math.round(execution.latencyMs * 0.25),
      details: execution.output,
      timestamp: ts(70),
    },
    {
      id: "s5",
      label: "Final Result",
      description: execution.status === "success" ? "Result delivered to client" : "Error returned",
      status: execution.status === "success" ? "done" : "error",
      latencyMs: Math.round(execution.latencyMs * 0.1),
      timestamp: ts(execution.latencyMs),
    },
  ];

  return (
    <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-3.5 h-3.5 text-yellow-400" />
        <span className="text-xs font-semibold text-white">Tool Execution Monitor</span>
        <Badge className="bg-green-900 text-green-300 border-0 text-xs ml-auto">{execution.latencyMs}ms total</Badge>
      </div>
      <div className="relative">
        {steps.map((step, i) => (
          <div key={step.id} className="flex gap-3">
            {/* Connector */}
            <div className="flex flex-col items-center">
              <StepIcon status={step.status} />
              {i < steps.length - 1 && (
                <div className={`w-px flex-1 min-h-4 mt-1 ${step.status === "done" ? "bg-green-600" : "bg-slate-700"}`} />
              )}
            </div>

            {/* Content */}
            <div className="pb-4 flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className={`text-xs font-semibold ${step.status === "done" ? "text-white" : step.status === "error" ? "text-red-400" : "text-slate-500"}`}>
                  {step.label}
                </p>
                {step.latencyMs && (
                  <span className="text-xs text-slate-500 flex items-center gap-0.5">
                    <Clock className="w-2.5 h-2.5" />
                    {step.latencyMs}ms
                  </span>
                )}
                {step.details != null && (
                  <button
                    onClick={() => setExpanded(expanded === step.id ? null : step.id)}
                    className="ml-auto text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-0.5"
                  >
                    {expanded === step.id ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                    detail
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">{step.description}</p>
              {expanded === step.id && step.details != null && (
                <pre className="mt-2 p-2 rounded bg-slate-900 text-green-300 text-xs overflow-x-auto max-h-40">
                  {JSON.stringify(step.details, null, 2)}
                </pre>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Message Bubble ────────────────────────────────────────────────────────────

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center ${isUser ? "bg-indigo-600" : "bg-slate-700"}`}>
        {isUser ? <User className="w-3.5 h-3.5 text-white" /> : <Bot className="w-3.5 h-3.5 text-white" />}
      </div>
      <div className={`max-w-lg ${isUser ? "items-end" : "items-start"} flex flex-col gap-1`}>
        <div className={`px-3 py-2 rounded-xl text-sm ${isUser ? "bg-indigo-600 text-white rounded-tr-sm" : "bg-white border border-slate-200 text-slate-800 rounded-tl-sm"}`}>
          {message.content}
        </div>
        {message.execution && <ExecutionMonitor execution={message.execution} />}
        <p className="text-xs text-slate-400" suppressHydrationWarning>{message.timestamp.toLocaleTimeString()}</p>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function PlaygroundPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Welcome to the MCP Playground! Select a preset query or enter a tool call below to see the Model Context Protocol in action. Each execution will show a real-time tool execution monitor.",
      timestamp: new Date(),
    },
  ]);
  const [selectedPreset, setSelectedPreset] = useState<(typeof PRESET_QUERIES)[0] | null>(null);
  const [loading, setLoading] = useState(false);

  async function executeQuery(preset: (typeof PRESET_QUERIES)[0]) {
    if (loading) return;
    setLoading(true);
    setSelectedPreset(preset);

    // Add user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: `Execute: ${preset.query} ${JSON.stringify(preset.input)}`,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await fetch("/api/mcp/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolName: preset.query, input: preset.input }),
      });
      const data = await res.json();

      const execution: MCPToolExecution = data.execution ?? data.data ?? data;
      const resultSummary = execution.status === "success"
        ? `Tool executed successfully in ${execution.latencyMs}ms. Inspect the execution monitor below for the full input/output.`
        : `Execution failed. Inspect the execution monitor below.`;

      const assistantMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: resultSummary,
        timestamp: new Date(),
        execution,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const errMsg: Message = {
        id: `err-${Date.now()}`,
        role: "assistant",
        content: "Network error — could not reach the MCP execute endpoint. Ensure the dev server is running.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
      setSelectedPreset(null);
    }
  }

  return (
    <div className="h-full flex flex-col">
      <PageHeader
        title="MCP Playground"
        description="Execute MCP tools interactively and observe real-time tool execution with request/response inspection."
        badge="Interactive"
      />

      <div className="grid grid-cols-4 gap-6 flex-1 min-h-0">
        {/* Left: Preset Queries + Resource Info */}
        <div className="space-y-4">
          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Play className="w-3 h-3" /> Preset Queries
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5">
              {PRESET_QUERIES.map((p) => (
                <button
                  key={p.label}
                  onClick={() => executeQuery(p)}
                  disabled={loading}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs border transition-colors ${
                    selectedPreset?.label === p.label && loading
                      ? "bg-indigo-100 border-indigo-300 text-indigo-700"
                      : "border-slate-200 hover:bg-slate-50 text-slate-700"
                  } disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  <div className="flex items-center gap-1.5">
                    {selectedPreset?.label === p.label && loading ? (
                      <Loader2 className="w-2.5 h-2.5 animate-spin text-indigo-500 shrink-0" />
                    ) : (
                      <Zap className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                    )}
                    <span className="font-medium">{p.label}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono truncate">{p.query}</p>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <Database className="w-3 h-3" /> Resources
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { uri: "resource://goals", label: "Goals", count: 6 },
                { uri: "resource://tasks", label: "Tasks", count: 8 },
                { uri: "resource://learning-paths", label: "Learning", count: 2 },
              ].map((r) => (
                <div key={r.uri} className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-700">{r.label}</p>
                    <p className="text-xs font-mono text-orange-500 truncate">{r.uri}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">{r.count}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right: Chat Window */}
        <Card className="col-span-3 border-slate-200 flex flex-col" style={{ minHeight: "60vh" }}>
          <CardHeader className="pb-2 shrink-0">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Bot className="w-4 h-4 text-indigo-500" />
                MCP Chat Interface
              </CardTitle>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs text-slate-500">MCP Server Online</span>
              </div>
            </div>
          </CardHeader>
          <Separator />

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-50">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="px-3 py-2 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 text-indigo-500 animate-spin" />
                  <span className="text-sm text-slate-500">Executing MCP tool…</span>
                </div>
              </div>
            )}
          </div>

          <Separator />
          <div className="p-3 shrink-0">
            <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-100 text-xs text-slate-400">
              <Send className="w-3.5 h-3.5" />
              <span>Select a preset from the left panel to execute an MCP tool call.</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
