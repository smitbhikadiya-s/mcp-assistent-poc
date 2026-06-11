"use client";

import { useState } from "react";
import { Code2, Database, History, ChevronDown, ChevronRight, Clock, CheckCircle2, XCircle, Tag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { PageHeader } from "@/components/layout/PageHeader";
import { MCP_TOOLS, MCP_RESOURCES, MOCK_TOOL_EXECUTIONS } from "@/lib/mock-data";

function JsonViewer({ data, label }: { data: unknown; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium"
      >
        {open ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
        {label}
      </button>
      {open && (
        <pre className="mt-1.5 p-3 rounded-lg bg-slate-950 text-green-400 text-xs overflow-x-auto max-h-48">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}

function ToolCard({ tool }: { tool: (typeof MCP_TOOLS)[0] }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Card className="border-slate-200">
      <CardContent className="pt-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-start gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
              <Code2 className="w-4 h-4 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800 font-mono">{tool.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{tool.description}</p>
            </div>
          </div>
          <Badge className="bg-purple-100 text-purple-700 text-xs border-0">{tool.category}</Badge>
        </div>
        <div className="flex items-center gap-4 mt-3 mb-3">
          <div className="text-center">
            <p className="text-lg font-bold text-slate-800">{tool.executionCount}</p>
            <p className="text-xs text-slate-400">executions</p>
          </div>
          <Separator orientation="vertical" className="h-8" />
          <div className="text-center">
            <p className="text-lg font-bold text-slate-800">{tool.avgLatencyMs}ms</p>
            <p className="text-xs text-slate-400">avg latency</p>
          </div>
          <Separator orientation="vertical" className="h-8" />
          <div className="text-center">
            <p className="text-lg font-bold text-green-600">100%</p>
            <p className="text-xs text-slate-400">success</p>
          </div>
        </div>
        <Separator className="my-2" />
        {tool.inputSchema && typeof tool.inputSchema === "object" && "properties" in tool.inputSchema && (
          <div className="mb-2">
            <p className="text-xs text-slate-500 font-medium mb-1.5">Parameters</p>
            <div className="flex flex-wrap gap-1">
              {Object.keys((tool.inputSchema as Record<string, unknown>).properties as object).map((paramName) => (
                <span key={paramName} className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                  <Tag className="w-2.5 h-2.5" />
                  {paramName}
                </span>
              ))}
            </div>
          </div>
        )}
        <JsonViewer data={tool.inputSchema} label="View Input Schema" />
      </CardContent>
    </Card>
  );
}

function ResourceCard({ resource }: { resource: (typeof MCP_RESOURCES)[0] }) {
  return (
    <Card className="border-slate-200">
      <CardContent className="pt-4">
        <div className="flex items-start gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
            <Database className="w-4 h-4 text-orange-600" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800">{resource.name}</p>
            <p className="text-xs font-mono text-orange-600 mt-0.5 truncate">{resource.uri}</p>
            <p className="text-xs text-slate-500 mt-1">{resource.description}</p>
          </div>
        </div>
        <Separator className="my-2" />
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Access Count</p>
            <p className="text-sm font-bold text-slate-800">{resource.accessCount}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">MIME Type</p>
            <p className="text-xs font-mono text-slate-600">{resource.mimeType}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function InspectorPage() {
  const [selectedExecution, setSelectedExecution] = useState<string | null>(null);

  const selected = MOCK_TOOL_EXECUTIONS.find((e) => e.id === selectedExecution);

  return (
    <div>
      <PageHeader
        title="MCP Inspector"
        description="Inspect registered MCP tools, resources, and execution history in real time."
        badge="Inspector"
      />

      <Tabs defaultValue="tools">
        <TabsList className="mb-6">
          <TabsTrigger value="tools" className="gap-1.5">
            <Code2 className="w-3.5 h-3.5" />
            Tools ({MCP_TOOLS.length})
          </TabsTrigger>
          <TabsTrigger value="resources" className="gap-1.5">
            <Database className="w-3.5 h-3.5" />
            Resources ({MCP_RESOURCES.length})
          </TabsTrigger>
          <TabsTrigger value="history" className="gap-1.5">
            <History className="w-3.5 h-3.5" />
            Execution History
          </TabsTrigger>
        </TabsList>

        {/* Tools Tab */}
        <TabsContent value="tools">
          <div className="grid grid-cols-2 gap-4">
            {MCP_TOOLS.map((tool) => (
              <ToolCard key={tool.name} tool={tool} />
            ))}
          </div>
        </TabsContent>

        {/* Resources Tab */}
        <TabsContent value="resources">
          <div className="grid grid-cols-3 gap-4">
            {MCP_RESOURCES.map((resource) => (
              <ResourceCard key={resource.uri} resource={resource} />
            ))}
          </div>
          <Card className="mt-6 border-slate-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-slate-700">Resource URIs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {MCP_RESOURCES.map((r) => (
                  <div key={r.uri} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <code className="text-xs font-mono text-orange-600 flex-1">{r.uri}</code>
                    <span className="text-xs text-slate-500">{r.mimeType}</span>
                    <Badge variant="secondary" className="text-xs">{r.accessCount} accesses</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history">
          <div className="grid grid-cols-5 gap-6">
            {/* Execution list */}
            <div className="col-span-2 space-y-2">
              <p className="text-xs font-medium text-slate-500 mb-3">
                {MOCK_TOOL_EXECUTIONS.length} recorded executions
              </p>
              {[...MOCK_TOOL_EXECUTIONS].reverse().map((ex) => (
                <button
                  key={ex.id}
                  onClick={() => setSelectedExecution(ex.id === selectedExecution ? null : ex.id)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    ex.id === selectedExecution
                      ? "border-indigo-300 bg-indigo-50"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      {ex.status === "success" ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-red-500" />
                      )}
                      <span className="text-xs font-semibold text-slate-800 font-mono">
                        {ex.toolName.replace(/_/g, " ")}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {ex.latencyMs}ms
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{new Date(ex.timestamp).toLocaleString()}</p>
                </button>
              ))}
            </div>

            {/* Request/Response Viewer */}
            <div className="col-span-3">
              <Card className="border-slate-200 sticky top-4">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold text-slate-700">
                    Request &amp; Response Viewer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selected ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-50">
                        <div className="flex-1">
                          <p className="text-xs font-medium text-slate-500">Tool</p>
                          <p className="text-sm font-mono font-semibold text-slate-800">{selected.toolName}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-medium text-slate-500">Status</p>
                          <Badge className={`text-xs border-0 ${selected.status === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                            {selected.status}
                          </Badge>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-medium text-slate-500">Latency</p>
                          <p className="text-sm font-semibold text-slate-800">{selected.latencyMs}ms</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-1.5">Request Input</p>
                        <pre className="p-3 rounded-lg bg-slate-950 text-green-400 text-xs overflow-x-auto max-h-48">
                          {JSON.stringify(selected.input, null, 2)}
                        </pre>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-500 mb-1.5">Response Output</p>
                        <pre className="p-3 rounded-lg bg-slate-950 text-blue-400 text-xs overflow-x-auto max-h-64">
                          {JSON.stringify(selected.output, null, 2)}
                        </pre>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center text-slate-400">
                      <History className="w-8 h-8 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">Select an execution to inspect</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
