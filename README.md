# wingoaaal Football MCP (remote)

[![mcptry](https://mcptry.com/badge/xyz.wingoaaal/football)](https://mcptry.com/servers/xyz.wingoaaal/football)
[![wingoaaal Football MCP on mcprush](https://mcprush.com/badge/wingoaaal-football-mcp/score.svg)](https://mcprush.com/to/wingoaaal-football-mcp?ref=badge)
[![SealKeeper SEAL](https://api.sealkeeper.run/v1/agents/ZOn3Om2DSPfoYm30-YDdiY9ODySSwUT7s-gmdvlzbB8/badge.svg)](https://sealkeeper.run/agents/wingoaaal.xyz/wingoaaal-xyz)

A **remote** [Model Context Protocol](https://modelcontextprotocol.io) server exposing free football tools
and read-only football data from [wingoaaal.xyz](https://wingoaaal.xyz).

No installation, no API key, no auth.

```
Endpoint:  https://wingoaaal.xyz/api/mcp
Transport: Streamable HTTP
Health:    https://wingoaaal.xyz/api/mcp/health
Docs:      https://wingoaaal.xyz/developers
```

## Why this server

- **Read-only**: no betting, account, or write operations.
- **Small tool surface**: 7 named football tools, not a generic fetch proxy.
- **Answer-ready**: every call returns readable text plus `structuredContent` and a `Source:` URL.
- **No setup**: remote Streamable HTTP endpoint, or one-line `npx` stdio proxy.
- **Free**: no API key, no sign-up, 60 requests/minute per IP.

## What you can ask

```
"Show me the Premier League table and the top three."
"What football is on today? Filter for Arsenal."
"How did Manchester United get on in their last match?"
"Which is better, 4-3-3 or 4-4-2? Run 1,000 matches."
"Give me today's five-question football quiz."
"Find a football article about offside."
```

## Tools

| Tool | What it returns |
|---|---|
| `get_daily_quiz` | Today's five football questions and options (no answer key) |
| `simulate_formations` | 1,000 simulated matches between two formations: win/draw/loss %, goals per match, most common scoreline |
| `get_league_table` | Current league table (PL, LaLiga, Serie A, Bundesliga, Ligue 1, UCL, Eredivisie, Liga Portugal, J1, Brazil Serie A) |
| `get_football_fixtures` | Fixtures and results for a date, optional team filter |
| `get_match_result` | Most recent finished match for a team |
| `list_free_football_tools` | Catalogue of free football tools on the site |
| `search_football_blog` | Football analysis articles matching a query |

Design: read-only (no submissions, no betting data), every result includes a `Source:` link,
rate limited to 60 requests/minute per IP.

## Example calls

### League table (natural language)

```bash
curl -X POST https://wingoaaal.xyz/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":
       {"name":"get_league_table",
        "arguments":{"league":"Premier League"}}}'
```

`league` accepts names such as `Premier League`, `EPL`, `La Liga`, `Serie A`,
`Bundesliga`, `Champions League`. You do not need to know internal league codes.

### Fixtures for a date

```bash
curl -X POST https://wingoaaal.xyz/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":
       {"name":"get_football_fixtures",
        "arguments":{"date":"2026-12-13","team":"Arsenal","limit":5}}}'
```

### Today's quiz

```bash
curl -X POST https://wingoaaal.xyz/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":
       {"name":"get_daily_quiz","arguments":{}}}'
```

Each response includes:

- human-readable `content`
- machine-readable `structuredContent`
- a `Source:` link with `utm_source=mcp` attribution

## Three ways to connect

### 1) Remote HTTP (recommended)

Point any MCP client straight at the hosted endpoint:

```
https://wingoaaal.xyz/api/mcp
```

### 2) stdio via npx (for clients that only support stdio)

This repo is also a tiny stdio proxy that forwards every tool call to the hosted endpoint:

```bash
npx -y github:rectinajh/wingoaaal-mcp
```

Client config:

```json
{
  "mcpServers": {
    "wingoaaal": { "command": "npx", "args": ["-y", "github:rectinajh/wingoaaal-mcp"] }
  }
}
```

### 3) via mcprush (hosted gateway)

[mcprush](https://mcprush.com/wingoaaal/wingoaaal-football-mcp) lists this server and routes calls through its gateway to the publisher's endpoint (tool-list grade 96/100 · 7 tools · MIT). Free to install; the gateway uses your mcprush key, and calls show up in its studio.

```bash
npx mcprush@latest add wingoaaal/wingoaaal-football-mcp
```

## Add it to a client

**Claude** (web/desktop): Settings → Connectors → Add custom connector → `https://wingoaaal.xyz/api/mcp`

**Cursor** — `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "wingoaaal": { "url": "https://wingoaaal.xyz/api/mcp" }
  }
}
```

**Claude Desktop** — `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "wingoaaal": { "url": "https://wingoaaal.xyz/api/mcp" }
  }
}
```

## Verify it works

```bash
curl https://wingoaaal.xyz/api/mcp/health

curl -X POST https://wingoaaal.xyz/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## Response format

Tools that return data expose an `outputSchema` and `structuredContent`, so MCP
clients can parse results without guessing from text. Every tool is annotated
`readOnlyHint: true`, `destructiveHint: false` and `idempotentHint: true`.

```
content          → readable answer (safe to show to the user)
structuredContent → JSON fields for agents/UI
Source: URL      → canonical page, with UTM attribution
```

## Limits and privacy

- Read-only endpoints; no betting or account actions.
- No API key, no OAuth, no cookies.
- Rate limit: 60 requests/minute per IP.
- Tool calls are aggregated for reliability (tool name, latency, success/failure);
  no message content is stored.

## Registry listings

- [Official MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=wingoaaal) — `xyz.wingoaaal/football`
- [Glama](https://glama.ai/mcp/servers/rectinajh/wingoaaal-mcp)
- [Serverdex](https://serverdex.io/server/xyz-wingoaaal-football)
- [mcptry](https://mcptry.com/servers/xyz.wingoaaal/football)
- [mcprush](https://mcprush.com/wingoaaal/wingoaaal-football-mcp) — tool-list grade 96/100 · 7 tools
- [SealKeeper](https://sealkeeper.run/agents/wingoaaal.xyz/wingoaaal-xyz) — Bronze SEAL · owner verified

## Licence

Tool responses are free to use with attribution to wingoaaal.xyz.
League table data by [SportStatsAPI](https://sportstatsapi.com).
