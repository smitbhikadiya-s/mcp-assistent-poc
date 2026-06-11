import { createMCPServer } from "@/lib/mcp-server";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { type NextRequest } from "next/server";

// Stateless MCP endpoint — new transport per request (required for Next.js serverless)
async function handleMCP(req: NextRequest): Promise<Response> {
  console.log(`\n[MCP Route] ▶ Incoming ${req.method} request`);
  console.log(`[MCP Route]   URL: ${req.url}`);

  const server = createMCPServer();
  console.log(`[MCP Route]   McpServer created from mcp-server.ts`);

  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined, // stateless mode
    enableJsonResponse: true,      // simple JSON responses (no SSE streaming needed)
  });
  console.log(`[MCP Route]   Transport created (stateless, JSON mode)`);

  await server.connect(transport);
  console.log(`[MCP Route]   Server connected to transport — tools & resources registered`);

  const body = req.method === "POST" ? await req.clone().text() : "(none)";
  try { console.log(`[MCP Route]   Body: ${body}`); } catch { /* ignore */ }

  const response = await transport.handleRequest(req);
  console.log(`[MCP Route] ◀ Response status: ${response.status}\n`);
  return response;
}

export async function GET(req: NextRequest) {
  return handleMCP(req);
}

export async function POST(req: NextRequest) {
  return handleMCP(req);
}

export async function DELETE(req: NextRequest) {
  return handleMCP(req);
}
