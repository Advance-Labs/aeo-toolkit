---
title: Tool reference
description: >-
  The hosted platform (six browser tools, two MCP servers with 46 distinct tools, a content agent) and the open Chrome extension, and which parts live in this repo.
---

The hosted platform is proprietary and moved to a private repository on 2026-10-20: **six browser
tools**, **two MCP servers** with 46 distinct tools, and a scheduled content agent, all served from
advancelabs.dev. This repo holds the open core: the six npm packages, the Chrome extension
(`apps/chrome-extension`) and the skills. Routes and engines below describe the hosted platform; its
code is not in this repo.

> The tools were originally nine standalone apps. [ADR-0003](../adr/0003-single-vercel-deployment.md)
> consolidated every HTTP deployable into one hosted app; the standalone apps were deleted and their
> logic preserved in the `@advance-labs/*` packages.

## Browser tools (6)

Free, no sign-up, hosted at [advancelabs.dev/tools](https://advancelabs.dev/tools).

| Tool | Route | API | Engine |
|---|---|---|---|
| Technical SEO + AEO audit | `/tools/audit` | `/api/audit/technical` (+ `/pdf`) | `crawler` → `html-parser` → `schema-validator` → `scoring` |
| E-E-A-T scanner | `/tools/eeat` | `/api/audit/eeat` | `scoring` (`eeatScore`, 14 signals) |
| llms.txt generator | `/tools/llms-txt` | `/api/generate` | `crawler` + `html-parser` |
| GA4 + GSC chat | `/tools/chat` | `/api/chat` | hosted Google clients + BYOK LLM |
| Backlink graph (3D) | `/tools/graph` | `/api/graph` (+ `/stream`, `/expand`) | hosted backlink engine + WebGL |
| Authority | `/tools/authority` | hosted | hosted |

## MCP servers — 2

Served by the hosted platform as Streamable-HTTP route handlers via the `mcp-handler` adapter.
**Research has 12 tools and AEO Toolkit has 45; 46 distinct tools in total.** The connection page is [`/mcp`](https://advancelabs.dev/mcp).
Every research tool is **read-only**. No tool edits your site. Eight AEO Toolkit tools act on your
account and say so in their annotations (`readOnlyHint: false`): `check_ai_visibility`,
`get_visibility_report` and `discover_ranking_prompts` save to your dashboard and use your plan's
quota, `submit_indexnow` and `submit_to_bing` submit URLs to IndexNow and Bing,
`install_ai_crawler_collector` creates your collector key if you have none (it never rotates one),
`create_project` adds a site to your workspace, and `set_project_sources` chooses a project's Search Console, GA4 and Bing sources.

Research needs no login. **AEO Toolkit has one**: an anonymous request gets a 401
whose `WWW-Authenticate` names `/.well-known/oauth-protected-resource/api/mcp/search/mcp`, and the
client then logs in against the authorization server at `/api/mcp/oauth` (Dynamic Client
Registration, PKCE, and Google's consent screen as the approval step). The tokens it issues name
the user's stored Google connection, so the tools refresh Google access on their own. A raw Google
`Authorization: Bearer` token and `x-bing-api-key` still work, unchanged. The ROOT
`/.well-known/oauth-*` documents return 404 on purpose: advertising OAuth at the root would drag
the keyless research server into a login they don't need.

### Connecting

Nothing to install — these are hosted HTTP endpoints. In Claude Code:

```bash
claude mcp add --transport http --scope user aeo-research https://aeo.advancelabs.dev/api/mcp/research/mcp
claude mcp add --transport http --scope user aeo-toolkit  https://aeo.advancelabs.dev/api/mcp/search/mcp
```

For Claude.ai, Cursor and other clients, see the [connection page](https://advancelabs.dev/mcp)
or the JSON block in the [README](../../README.md#connect-the-mcp-servers). The trailing `/mcp`
is required — the bare `/api/mcp/<slug>` returns the adapter's own "Not found".

| Server | Endpoint | Auth | Tools |
|---|---|---|---|
| Research | `/api/mcp/research/mcp` | none | `analyze_website_aeo`, `check_ai_visibility`, `discover_ranking_prompts`, `get_visibility_report`, `compare_competitor_visibility`, `find_prospects`, `find_mentions`, `extract_contact_info`, `check_page_history`, `generate_outreach_email`, `verify_page_links`, `find_competitor_link_sources` |
| AEO Toolkit (account) | `/api/mcp/search/mcp` | AEO Toolkit account sign-in (OAuth); Google, Bing and AI keys come from the account. Legacy Google BYOK + `x-bing-api-key` still work for the search tools | 45: the 24 search tools below; the 4 project tools below plus `list_workspaces`; `check_ai_visibility`, `get_visibility_report`, `discover_ranking_prompts`, `analyze_website_aeo`, `get_keyword_volumes`, `suggest_keywords` (saved to your workspace); `indexing_status`, `submit_indexnow`, `submit_to_bing`; and the 7 backlink tools |

The account server kept the search server's URL. `/api/mcp/toolkit/mcp` (the old signed-in server) and
`/api/mcp/ga-gsc/mcp` still work as compatibility aliases, so existing client configs need no change.

The research server replaced two servers on 2026-11-14: `aeo-visibility` (`/api/mcp/ai-visibility/mcp`)
and `aeo-backlink` (`/api/mcp/backlink/mcp`). Both URLs still work and serve their own tools, so
existing configs need no change.

### Search tools (on the AEO Toolkit server): 24 tools

| Tool | Engine | Notes |
|---|---|---|
| `list_ga4_properties` | Google | |
| `list_gsc_sites` | Google | |
| `ga4_run_report` | Google | |
| `gsc_search_analytics` | Google | |
| `gsc_top_queries` | Google | |
| `gsc_ctr_gaps` | Google | |
| `compare_periods` | Google | |
| `gsc_traffic_drop` | Google | |
| `gsc_search_appearance` | Google | Search Console performance by Search appearance, such as rich results. Not AI citation visibility |
| `gsc_cannibalization` | Google | |
| `gsc_decay` | Google | |
| `gsc_url_inspect` | Google | up to 25 URLs per call; read-only, cannot request indexing |
| `list_bing_sites` | Bing | |
| `bing_traffic_stats` | Bing | |
| `bing_top_queries` | Bing | |
| `bing_top_pages` | Bing | |
| `bing_query_pages` | Bing | exactly one of `query`/`page` |
| `bing_index_health` | Bing | crawl stats, crawl issues, submission quota |
| `bing_keyword_research` | Bing | no Google Search Console equivalent exists |
| `compare_engines` | Google + Bing | merged rows with an explicit coverage block |
| `engine_divergence` | Google + Bing | classifies each query as google_specific / bing_specific / broad |
| `get_ai_demand` | AI crawler collector | measured AI-assistant fetches per page and day beside search and training crawls, verified vs unverified split, change on the previous period; needs the collector installed; read-only, uses no checks |
| `verify_ai_crawler` | AI crawler registry | is this User-Agent and IP a real AI crawler: claimed bot, vendor, kind, and whether the IP is in the vendor's published ranges; read-only, uses no checks |
| `install_ai_crawler_collector` | AI crawler collector | install steps and code for counting AI-assistant requests (Next.js, Cloudflare, WordPress, Vercel drain or other); creates the collector key if none exists, never rotates one; uses no checks |

On the signed-in server, Bing uses the Webmaster key saved on your project. The legacy path is an
`X-Bing-Api-Key` request header, or a static `BING_API_KEY` environment variable as a fallback. A missing Bing key does not fail the server: Bing tools return
their own credential error, but the twelve Google tools keep working, and the server degrades to
Google-only rather than failing outright.

> **`engine_divergence` and the two engines' date windows.** Bing's `GetQueryStats` takes no date
> parameter, so `compare_engines` honours the requested range on the Google side only and labels
> the Bing side as its own unwindowed aggregate. `engine_divergence` does honour the range on both
> sides, by a different route: it fetches Bing once and buckets the rows locally on each row's own
> date, which works because Bing returns one row per (query x date) rather than one aggregate per
> query. Verified against the live API on 2026-09-09 (`maxRowsForOneQuery=3` across
> `distinctDates=6`). When an engine cannot answer a half, that key is reported as
> `insufficient_data` — never as zero clicks, which would manufacture a confident verdict out of
> an API failure.

### Project tools (on the AEO Toolkit server): 4 tools

These manage the sites a workspace tracks. None of them uses checks.

| Tool | Notes |
|---|---|
| `list_projects` | The sites a workspace tracks, with brand terms, competitors and how many of the plan's project slots are used. Read-only |
| `create_project` | Starts tracking a site, as New project does in the dashboard. Uses one project slot. Brand terms are read from the home page when it can be fetched. Search Console, GA4 and Bing sources are still picked in Project settings, or with `set_project_sources` |
| `get_project_sources` | Which Search Console site, GA4 property and Bing site a project uses, whether Google and Bing are connected, and the sites and properties you can choose from. Read-only |
| `set_project_sources` | Chooses the Search Console site, GA4 property or Bing site for a project, as Project settings does. Only values Google or Bing lists for the workspace are accepted. Workspace owners only. Fields you leave out stay as they are |

### Limits of the link and mention tools

`find_mentions` and `find_competitor_link_sources` (on both servers) get their results from web search. The results are approximate. They are not a full backlink index and will miss links that search does not surface. Use them to find leads, then check each page yourself.

### Audit crawl sizes

The free SEO audit tool crawls up to 50 pages. The MCP `analyze_website_aeo` tool and the dashboard Audits page crawl up to 10 pages from the URL you give.

### Skills

The MCP tools detect and measure; the [agent skills](../../skills/README.md) carry the method for
fixing what they find. 24 skills cover every one of the 58 scoring rules (each rule has exactly one
owning skill, see the [audit rules](https://advancelabs.dev/docs/aeo-toolkit/rules/aeo)) plus measurement workflows on top of the
search and visibility tools. One command installs the skills together with these two servers:

```bash
/plugin install aeo-toolkit --marketplace Advance-Labs/aeo-toolkit
```

## Content agent — 1

The blogging agent runs as a **Vercel Cron** (`/api/cron/blogging`, daily 13:00 UTC), not a separate
app. Its pipeline — research → draft → edit → dedup → schedule → publish → self-correct — lives in
the hosted platform (the code is in the private repository).

## Chrome extension — 1

[`apps/chrome-extension`](../../apps/chrome-extension) runs `@advance-labs/scoring` in single-page
mode against the active tab. The audit is fully client-side — the only network calls are same-origin
fetches for `robots.txt`, `sitemap.xml`, and `llms.txt`. Exports a PDF via `jsPDF`.

## The scoring engine

All audit surfaces share one rule engine. The code is the source of truth:

| Rule set | Count | Covers |
|---|---|---|
| `technicalSeoRules` | 31 | robots/sitemap/llms.txt, HTTPS, meta, Open Graph, canonical, structured data, content, mobile |
| `aeoRules` | 13 | answerability, answer-engine schema, GPTBot/ClaudeBot/PerplexityBot directives, content extractability |
| `auditRules` (the two above) | 44 | what the hosted technical audit runs |
| `eeatSignalDefs` | 14 | the separate E-E-A-T scan: Experience, Expertise, Authoritativeness, Trust |

44 + 14 = 58 is the engine total, never what a single audit runs. The Chrome Web Store build
(0.3.2, checked 2026-11-17) runs 44 checks.

`mode: 'single-page'` runs the same rules minus multi-page crawl signals; this is what the extension uses.
