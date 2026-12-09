# wingoaaal Football MCP (remote)

[![mcptry](https://mcptry.com/badge/xyz.wingoaaal/football)](https://mcptry.com/servers/xyz.wingoaaal/football)

[![wingoaaal Football — listed on Serverdex](https://serverdex.io/brand/badge.svg)](https://serverdex.io/server/xyz-wingoaaal-football?utm_source=badge)

A **remote** [Model Context Protocol](https://modelcontextprotocol.io) server exposing free football tools
and read-only football data from [wingoaaal.xyz](https://wingoaaal.xyz).

No installation, no API key, no auth.

```
Endpoint:  https://wingoaaal.xyz/api/mcp
Transport: Streamable HTTP
Health:    https://wingoaaal.xyz/api/mcp/health
Docs:      https://wingoaaal.xyz/developers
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

## Two ways to connect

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

## Licence

Tool responses are free to use with attribution to wingoaaal.xyz.
League table data by [SportStatsAPI](https://sportstatsapi.com).
