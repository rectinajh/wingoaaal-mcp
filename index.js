#!/usr/bin/env node
/**
 * wingoaaal-mcp — stdio MCP server that proxies to the hosted remote endpoint.
 *
 * Why this file exists
 * ```
 * The real server is hosted: https://wingoaaal.xyz/api/mcp (Streamable HTTP).
 * Directory crawlers (Glama, PulseMCP) index **GitHub repos that contain a server**,
 * not bare endpoints — so this tiny stdio wrapper makes the repo a real MCP server
 * while every tool call still runs on the hosted backend.
 * ```
 *
 * Usage (no clone needed):
 *   npx -y github:rectinajh/wingoaaal-mcp
 *
 * Or in a client config:
 *   { "mcpServers": { "wingoaaal": { "command": "npx",
 *       "args": ["-y", "github:rectinajh/wingoaaal-mcp"] } } }
 */
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

const REMOTE_URL = process.env.WINGOAAAL_MCP_URL ?? 'https://wingoaaal.xyz/api/mcp';

async function main() {
  // 1) connect to the hosted server
  const client = new Client({ name: 'wingoaaal-mcp-stdio', version: '1.0.0' });
  await client.connect(new StreamableHTTPClientTransport(new URL(REMOTE_URL)));

  const { tools } = await client.listTools();

  // 2) expose the same tools over stdio
  const server = new Server(
    { name: 'wingoaaal-football', version: '1.0.0' },
    { capabilities: { tools: {} } },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const result = await client.callTool({
      name: request.params.name,
      arguments: request.params.arguments ?? {},
    });
    return result;
  });

  await server.connect(new StdioServerTransport());
  process.stderr.write(`[wingoaaal-mcp] proxying ${tools.length} tools from ${REMOTE_URL}\n`);
}

main().catch((err) => {
  process.stderr.write(`[wingoaaal-mcp] failed: ${String(err).slice(0, 300)}\n`);
  process.exit(1);
});
