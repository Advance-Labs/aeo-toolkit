---
title: Backlinks and the Links page
description: >-
  What the Links page shows, how often it refreshes, new and lost links, the competitor comparison, lost-link emails, plan limits, and how it differs from the web-search link tools.
sidebar:
  order: 7
---

The **Links** page in the dashboard tracks the sites that link to yours. It sits in the Track group of the sidebar. The numbers come from a third-party backlink index and are saved as snapshots, so you can see change over time.

## What the page shows

Four numbers sit at the top. Each shows its change since the previous snapshot.

| Number | Meaning |
|---|---|
| Referring domains | Distinct websites that link to the domain. More sites matter more than more links from one site. |
| Backlinks | Individual links, as the data provider found them. |
| Dofollow share | The share of links not marked nofollow. |
| Vendor rank | The provider's own 0 to 1000 strength score for the domain. It is not comparable with scores from other tools. |

Link counts differ between tools. Compare trends, not totals.

Below the numbers are four tabs.

- **Overview.** A trend of referring domains and a table of anchor text.
- **Referring domains.** The strongest sites that link to you, best vendor rank first.
- **New and lost.** Links gained and lost in the last 30 days, as seen at each refresh. This is for your own site.
- **Link gap.** Sites that link to a competitor but not to you.

## Competitors

If you added competitors on the Competitors page, a switch at the top lets you view each one. You see the same numbers for them, and the Link gap tab fills in. A gap domain that already links to you is left out.

Free has no competitor comparison. Pro tracks 3 competitors and Agency tracks 5.

## How often it refreshes

- **Your site.** Every 7 days on Pro and Agency, and every 30 days on Free.
- **Competitors and the link gap.** Monthly.
- **Refresh links.** The button pulls your data now. You can use it once a day.
- **If a refresh fails partway.** You can try again the same day. The parts that already arrived are kept, so the retry fetches only the missing parts.


## Lost-link emails

When a link from a high-rank site is lost, the workspace owners get an email. A high-rank site is one at 500 or above on the vendor's 0 to 1000 scale. The cut-off may change over time.

- The email only covers links lost since the previous snapshot. The first refresh never sends one.
- It is on by default.
- To turn it off, use the switch **Email owners when a high-rank link is lost** on the Links page. Only a workspace owner can change it.

## Plan limits

| | Free | Pro | Agency |
|---|---|---|---|
| Referring domains shown | 25 | 100 | 100 |
| Competitors compared | 0 | 3 | 5 |
| Your site refreshes every | 30 days | 7 days | 7 days |

Each table has a **Download CSV** button. Referring domains, New and lost, and Link gap can all be saved as CSV.

## Index data and web-search data

AEO Toolkit has two kinds of link tools. They answer different questions.

| | Links page and its MCP tools | Web-search link tools |
|---|---|---|
| Source | A stored backlink index, refreshed on a schedule | Web search results, fetched when you ask |
| Coverage | Counts and lists of linking sites, with history | Approximate. Search will miss links it does not surface |
| Good for | Watching your profile, new and lost links, the gap to a competitor | Finding unlinked mentions, contacts and outreach prospects |
| Tools | `get_link_profile`, `list_referring_domains`, `get_link_changes`, `get_link_gap`, `refresh_link_profile` | `find_mentions`, `find_competitor_link_sources`, `find_prospects`, `extract_contact_info`, `generate_outreach_email`, `check_page_history`, `verify_page_links` |

Use the index to see the whole picture. Then use the web-search tools to act on it. A good flow is to run `get_link_gap`, then pass those sites to `find_prospects`.

`find_competitor_link_sources` always uses web search. The index equivalent is `get_link_gap`.

## MCP tools

Five tools on the [AEO Toolkit server](../reference/tools.md) read the same stored data. None of them uses AI checks.

| Tool | What it does |
|---|---|
| `get_link_profile` | Summary of your site or a tracked competitor: referring domains, backlinks, dofollow share, vendor rank and the change since last time. |
| `list_referring_domains` | The top referring domains, best vendor rank first. |
| `get_link_changes` | New and lost links over the last 1 to 90 days, as seen at each refresh. |
| `get_link_gap` | Sites that link to a tracked competitor but not to you. |
| `refresh_link_profile` | Pulls your data now. Once a day. |

## See also

- [Backlink and citation prospecting](../use-cases/backlink-citation-prospecting.md) for the web-search workflow.
- [Dashboard tour](dashboard-tour.md) for the other pages.
