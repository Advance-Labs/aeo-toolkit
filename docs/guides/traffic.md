---
title: Traffic
description: >-
  What the Traffic page shows from Search Console and Google Analytics, how AI referral visits are counted, and how the competitor estimates work and what they cost in plan limits.
sidebar:
  order: 8
---

The **Traffic** page is in the Demand group of the sidebar, next to AI demand and Keywords. It has two parts. The first is your own traffic. The second is a rough size comparison with your competitors.

## Your traffic

This part needs Google connected to the project. If a link is missing, the page says what to fix: connect Google, reconnect it, or choose a Google Analytics property in Settings, then Connections.

| Tile | Where it comes from |
|---|---|
| Organic clicks | Search Console. The weekly total of clicks from Google Search, with the change on the week before. |
| Impressions | Search Console. How often your site appeared in Google results that week. |
| Sessions | Google Analytics. The last 28 days against the 28 before. |
| Engaged sessions | Google Analytics. The share of sessions it counts as engaged. |
| Visits from AI answers | Sessions from ChatGPT, Perplexity, Gemini, Copilot and Claude in the latest week. This needs Google Analytics. |

Two charts show Search clicks by week and Sessions by week. Two tables list your channels and your top landing pages for the last 28 days.

**What is stored.** The Search Console weekly totals are kept by the dashboard, so the history grows each week. Google Analytics numbers are read from Google when you open the page. They are not stored.

## Competitors (estimated)

The competitor table lists each competitor you track, and your own site on the same footing. For each one it shows:

- **Ranked keywords.** How many keywords the site ranks for.
- **Est. visits a month.** An estimate of organic visits, shown as "about" a number.
- **Vs a year ago.** The change over 12 months.

**These are model estimates, not measured traffic.** A data provider estimates visits from the keywords a site ranks for. It refreshes the model roughly every 30 to 90 days. For a small site the number can be far off, and it will not match another tool's model. Lead with the ranked-keyword counts and the trend. The page, the CSV and every MCP answer label the numbers as a model.

### Which market the estimates use

Estimates follow your project's market. The market is set once, from the countries of the keywords the project tracks. The most common country wins. If the project has no tracked keywords yet, the site's own country is used. After that the market stays put, so adding or removing keywords later does not move it.

Each market is fetched and stored on its own, so figures for one market never mix with another's.

The two competitor tools take an optional `market` argument, a lowercase country code such as `ca`. It fetches that one market without changing the project's market. On Free, only the project's own market is allowed. Pro and Agency can ask for any supported market.

### Plan limits

| | Free | Pro | Agency |
|---|---|---|---|
| Competitors estimated | 1 | 3 | 5 |
| History | Current month only | 12 months | 12 months |
| Refreshed | By hand, once a month | Weekly | Weekly |

If you track more competitors than your plan allows, the extra ones are not estimated, and the page says how many.

The **Refresh estimates** button fetches this month's figures now. Each figure is fetched once a month, so pressing it again costs nothing and changes nothing. Free never gets the history, so Free has no year-on-year change.

Competitor estimates do not use your AI engine checks.

## Download and MCP

Each part has a **Download CSV** button. The competitor CSV includes the model label.

Three MCP tools on the [AEO Toolkit server](../reference/tools.md) read this page.

| Tool | What it does |
|---|---|
| `get_traffic_overview` | Search Console weekly clicks and impressions, plus Google Analytics sessions, engaged rate, channels, landing pages and AI visits when connected. `weeks` sets the Search Console history, from 1 to 52. The default is 12. |
| `get_competitor_traffic` | Estimated visits and ranked-keyword counts for competitors and your own site, with up to 13 months of history. Optional `market` picks a country. |
| `refresh_competitor_traffic` | Fetches this month's estimates, and the history on Pro and Agency, now. Once a month per figure. Optional `market` picks a country. On Free it must be the project's own market. |

## See also

- [AI referral traffic in GA4](../use-cases/ai-referral-traffic-ga4.md) for how AI visits are found in Google Analytics.
- [Dashboard tour](dashboard-tour.md) for the other pages.
