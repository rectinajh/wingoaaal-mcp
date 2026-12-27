# Changelog

## v1.0.1 — 2026-12-09

- **Tool annotations**: all 7 tools now declare `readOnlyHint: true` (plus `destructiveHint`, `idempotentHint`, `openWorldHint`) so MCP clients can tell the server is read-only.
- **Registry metadata**: `server.json` moved to the `2025-12-11` schema; added `title` and icon (`https://wingoaaal.xyz/icon-512.png`); `websiteUrl` now points to `/developers`.
- **README**: added the mcptry badge.
- **Packaging**: added Dockerfile, lockfile, `.gitignore`, build/start scripts.

Server: `https://wingoaaal.xyz/api/mcp` — Streamable HTTP, no API key.

## v1.0.0 — 2026-12-08

- Initial release: 7 read-only football tools (`get_daily_quiz`, `simulate_formations`,
  `get_league_table`, `get_football_fixtures`, `get_match_result`,
  `list_free_football_tools`, `search_football_blog`) over a remote Streamable HTTP endpoint,
  plus an npx stdio proxy.
