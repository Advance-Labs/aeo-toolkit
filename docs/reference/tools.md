---
title: Tool reference
description: >-
  The hosted platform (six browser tools, two MCP servers with 74 distinct tools, a content agent) and the open Chrome extension, and which parts live in this repo.
---

The hosted platform is proprietary and moved to a private repository on 2026-10-20: **six browser
tools**, **two MCP servers** with 74 distinct tools, and a scheduled content agent, all served from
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
**Research has 12 tools and AEO Toolkit has 73; 74 distinct tools in total.** The connection page is [`/mcp`](https://advancelabs.dev/mcp).
Every research tool is **read-only**. No tool edits your site. Some AEO Toolkit tools act on your
account and say so in their annotations (`readOnlyHint: false`):

- `check_ai_visibility`, `get_visibility_report` and `discover_ranking_prompts` save to your dashboard and use your plan's quota.
- `submit_indexnow` and `submit_to_bing` submit URLs to IndexNow and Bing.
- `install_ai_crawler_collector` creates your collector key if you have none (it never rotates one).
- `create_project`, `update_project` and `set_project_sources` change a project in your workspace.
- `delete_project` permanently deletes a project with its prompts, runs, checks and audits. It takes two calls: the first only previews and returns a confirmation code, and the second must pass that code. Agents should ask you before the second call. Codes expire after about an hour.
- `add_keywords` starts tracking keywords. `remove_keywords` stops tracking them and deletes their stored volume history.
- `check_rank_now`, `refresh_link_profile` and `refresh_competitor_traffic` fetch fresh data from a data provider. They use a small data budget, not AI checks, and each is limited to once a day or once a month.
- `run_site_crawl` starts a crawl and `set_auto_crawl` switches the weekly crawl. Both are for workspace owners.
- `create_report` freezes a monthly report from your stored checks. It runs no new check and spends nothing. It needs Pro or higher.
- `create_report_share_link` makes a public link to a report. The link is shown once. It needs Pro or higher.
- `revoke_report_share_link` turns a share link off for good. It works on any plan, so a workspace that downgraded can still turn its links off.
- `list_reports` and `get_report` only read. They need Pro or higher. `get_report` shows the report numbers and its share links (status, expiry and views, never the link itself). See [Reports and sharing](../guides/reports-and-sharing.md).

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
| AEO Toolkit (account) | `/api/mcp/search/mcp` | AEO Toolkit account sign-in (OAuth); Google, Bing and AI keys come from the account. Legacy Google BYOK + `x-bing-api-key` still work for the search tools | 73: the 21 search tools and the 3 AI crawler tools; the 6 project tools plus `list_workspaces`; the 6 visibility, audit and explanation tools; the 6 keyword and rank tools; the 5 link-index tools; the 5 indexing tools; the 7 backlink and outreach tools; the 3 traffic tools; the 4 crawl tools; the 5 report tools; and `get_gsc_query_history`, which may be switched off on the hosted server |

The account server kept the search server's URL. `/api/mcp/toolkit/mcp` (the old signed-in server) and
`/api/mcp/ga-gsc/mcp` still work as compatibility aliases, so existing client configs need no change.

The research server replaced two servers on 2026-11-14: `aeo-visibility` (`/api/mcp/ai-visibility/mcp`)
and `aeo-backlink` (`/api/mcp/backlink/mcp`). Both URLs still work and serve their own tools, so
existing configs need no change.

### Search tools (on the AEO Toolkit server): 21 tools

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

### AI crawler tools (on the AEO Toolkit server): 3 tools

| Tool | Engine | Notes |
|---|---|---|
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

### Project tools (on the AEO Toolkit server): 6 tools

These manage the sites a workspace tracks. None of them uses checks.

| Tool | Notes |
|---|---|
| `list_projects` | The sites a workspace tracks, with brand terms, competitors and how many of the plan's project slots are used. Read-only |
| `create_project` | Starts tracking a site, as New project does in the dashboard. Uses one project slot. Brand terms are read from the home page when it can be fetched. Search Console, GA4 and Bing sources are still picked in Project settings, or with `set_project_sources` |
| `update_project` | Renames a project or sets its brand terms and competitors, as Project settings does. Uses no checks |
| `delete_project` | Permanently deletes a project with its prompts, runs, checks and audits, as Delete project does in Project settings. Frees a project slot. Two calls: without `confirm` it only previews and returns a confirmation code; with `confirm` set to that code it deletes. Codes expire after about an hour. Uses no checks |
| `get_project_sources` | Which Search Console site, GA4 property and Bing site a project uses, whether Google and Bing are connected, and the sites and properties you can choose from. Read-only |
| `set_project_sources` | Chooses the Search Console site, GA4 property or Bing site for a project, as Project settings does. Only values Google or Bing lists for the workspace are accepted. Workspace owners only. Fields you leave out stay as they are |

### Visibility, audit and explanation tools (on the AEO Toolkit server): 6 tools

| Tool | Notes |
|---|---|
| `check_ai_visibility` | Asks the AI engines a prompt and shows whether your site is cited, and at what rank. Counts against your monthly checks and is saved to your dashboard |
| `get_tracked_prompts` | The prompts a site tracks in your dashboard, with the latest finished result from each AI engine: whether the answer named or linked the site, its rank, and which tracked competitors were named. Asks no engine, so it is the free way to see current results. Checks made through MCP are not included. Read-only, uses no checks |
| `get_visibility_report` | Checks 1 to 5 prompts across the AI engines for a site. Counts against your monthly checks and is saved to your dashboard |
| `discover_ranking_prompts` | Suggests prompts a site should aim to be cited for. Uses one prompt suggestion. Nothing is run or saved |
| `analyze_website_aeo` | Crawls a URL and scores it with prioritized fixes. Uses one audit. A tracked site's home page is saved to its project's Audits |
| `explain_metric` | How one visibility number was calculated: the formula with your own counts, the run and engines used, and the errored checks left out. Metrics are `visibility`, `cited`, `position`, `winRate` and `competitorShare`. Read-only, uses no checks. See [How visibility is calculated](../guides/how-visibility-is-calculated.md#see-how-a-number-was-worked-out) |

### Keyword and rank tools (on the AEO Toolkit server): 6 tools

None of them uses AI checks. See [Google rankings](../guides/google-rankings.md).

| Tool | Notes |
|---|---|
| `get_keyword_volumes` | Weekly Bing search volume and estimated AI-assistant demand for the keywords tracked on a site, with history. Read-only |
| `suggest_keywords` | Keyword ideas for a site, seeded from its brand, prompts and competitors, ranked by weekly volume. Read-only |
| `add_keywords` | Starts tracking up to 20 keywords per call. With `google: true` it also tracks their Google positions, in the `location` you give (a Canadian city or "Whole country"), and checks them now. Google keywords count against your plan |
| `remove_keywords` | Stops tracking keywords. Their stored volume history is deleted |
| `get_rank_history` | Where each Google-tracked keyword ranks: position now, change, ranking page, rival positions and weekly history. A keyword that was not found reads "Not in top N", never 0. Read-only |
| `check_rank_now` | Runs one Google position check for a keyword you track on Google. Once per keyword per day. It uses the market the keyword is tracked in; pass `market` if it is tracked in more than one |

### Link-index tools (on the AEO Toolkit server): 5 tools

These read stored backlink snapshots, the same data as the Links page. None of them uses AI checks. See [Backlinks and the Links page](../guides/backlinks.md).

| Tool | Notes |
|---|---|
| `get_link_profile` | Summary for your site or a tracked competitor: referring domains, backlinks, dofollow share, vendor rank, change since last time. Read-only |
| `list_referring_domains` | Top referring domains, best vendor rank first. Read-only |
| `get_link_changes` | New and lost backlinks over the last 1 to 90 days, as seen at each refresh. Read-only |
| `get_link_gap` | Sites that link to a tracked competitor but not to you. Feed them to `find_prospects`. Read-only |
| `refresh_link_profile` | Fetches your site's backlink data now. Once a day |

### Indexing tools (on the AEO Toolkit server): 5 tools

| Tool | Notes |
|---|---|
| `indexing_status` | Indexing setup and recent runs for a project: the IndexNow key file, whether Bing is connected, auto on or off, and the Bing daily URL quota. Read-only |
| `submit_indexnow` | Pushes a project sitemap or up to 100 URLs to IndexNow (Bing, Yandex, Naver, Seznam). Google does not take IndexNow |
| `submit_to_bing` | Asks Bing to crawl a sitemap or up to 100 URLs, within the Bing daily quota |
| `brave_coverage` | A project's saved Brave Search coverage history: indexed counts and pages not found. Read-only, runs no Brave query |
| `brave_index_check` | Checks whether up to 10 of a project's pages are in Brave Search's index. Read-only |

### Traffic tools (on the AEO Toolkit server): 3 tools

None of them uses AI checks. See [Traffic](../guides/traffic.md).

| Tool | Notes |
|---|---|
| `get_traffic_overview` | Search Console weekly clicks and impressions, and with Google Analytics connected, sessions, engaged rate, channels, landing pages and AI visits. Read-only |
| `get_competitor_traffic` | Estimated visits and ranked-keyword counts for competitors and your own site, with up to 13 months of history. **A model, not measured traffic.** The estimates follow the project's market, set once from the countries of its tracked keywords. Optional `market` picks another country. Read-only |
| `refresh_competitor_traffic` | Fetches this month's estimates now. Once per figure per month. Optional `market` picks another country. On Free, only the project's own market |

### Crawl tools (on the AEO Toolkit server): 4 tools

None of them uses AI checks. They use your plan's monthly crawl pages. See [Full site crawl](../guides/full-site-crawl.md).

| Tool | Notes |
|---|---|
| `run_site_crawl` | Starts a background crawl of the whole site, up to your plan's page limit. Workspace owners only. Above 500 pages it needs `confirm: "crawl-large-site"` |
| `get_crawl` | Status and results of a crawl: pages crawled, issue counts, and what is new or fixed since the previous crawl. Read-only |
| `list_crawl_pages` | The URLs a crawl found one issue on, paged, up to 200 a call. Read-only |
| `set_auto_crawl` | Turns the weekly auto crawl on or off. Pro and Agency, owners only |

### Report tools (on the AEO Toolkit server): 5 tools

They need Pro or higher, except `revoke_report_share_link`. None of them runs a new check. See [Reports and sharing](../guides/reports-and-sharing.md).

| Tool | Notes |
|---|---|
| `create_report` | Freezes a monthly report from your stored checks. It runs no new check and spends nothing |
| `list_reports` | The reports a workspace has made. Read-only |
| `get_report` | The numbers in one report, and its share links (status, expiry and views, never the link itself). Read-only |
| `create_report_share_link` | Makes a public link to a report. The link is shown once |
| `revoke_report_share_link` | Turns a share link off for good. Works on any plan, so a downgraded workspace can still turn its links off |

### Search Console history tool (on the AEO Toolkit server): 1 tool

| Tool | Notes |
|---|---|
| `get_gsc_query_history` | Weekly Search Console clicks, impressions and average position for one query or the whole site, kept beyond Google's 16 month window. It is Google's own average, not a rank check. **It may be switched off on the hosted server.** When it is, the tool is still listed but returns "unavailable". Read-only, uses no checks |

### Limits of the link and mention tools

`find_mentions` and `find_competitor_link_sources` (on both servers) get their results from web search. The results are approximate. They are not a full backlink index and will miss links that search does not surface. Use them to find leads, then check each page yourself.

For index-backed data, use the five link-index tools above on the account server. They read a stored backlink index and keep history. `get_link_gap` is the index-backed version of `find_competitor_link_sources`. The two kinds of tool answer different questions. [Backlinks and the Links page](../guides/backlinks.md) compares them.

### Audit crawl sizes

The free SEO audit tool crawls up to 50 pages. The MCP `analyze_website_aeo` tool and the AEO audit tab on the dashboard Audits page crawl up to 10 pages from the URL you give. The Full crawl tab on Audits crawls the whole site, up to 50 pages on Free, 500 on Pro and 1,000 on Agency per crawl. It is a separate report and does not change the AEO score. See [Full site crawl](../guides/full-site-crawl.md). The crawler's user agent is `Mozilla/5.0 (compatible; RSiteAuditor)`. Allow it in a firewall if your site blocks bots. It follows `robots.txt`.

### Skills

The MCP tools detect and measure; the [agent skills](../../skills/README.md) carry the method for
fixing what they find. 25 skills cover every one of the 58 scoring rules (each rule has exactly one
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
