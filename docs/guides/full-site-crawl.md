---
title: Full site crawl
description: >-
  The Full crawl tab on Audits: how many pages each plan can crawl, the weekly auto crawl, the issues it finds, the crawler's user agent to allow in a firewall, and the MCP tools.
sidebar:
  order: 9
---

The **Audits** page has two tabs.

- **AEO audit.** The saved audit. It reads a sample of up to 10 pages and scores them on the 44 checks. This has not changed.
- **Full crawl.** A background crawl of the whole site, for technical problems. It does not change the AEO score. The two reports are separate.

## Run a crawl

1. Open Audits, then the **Full crawl** tab.
2. Pick a **Page limit**. The choices are 50, 100, 250, 500 and 1,000, up to your plan's limit.
3. Select **Run full crawl**.

Only a workspace owner can start a crawl. Only one crawl can run at a time for a site. A crawl takes several minutes. The tab shows progress and updates by itself. The crawler stays on your own domain.

When it finishes you see a summary strip: pages crawled, errors, warnings and notices, each with the change since the previous crawl.

## Plan limits

| | Free | Pro | Agency |
|---|---|---|---|
| Pages in one crawl, up to | 50 | 500 | 1,000 |
| Crawl pages per month | 100 | 3,000 | 10,000 |
| Weekly auto crawl | No | Yes | Yes |

Crawl pages are a separate allowance from your saved audits. One page crawled uses one crawl page. The count resets each calendar month. If a crawl fails, its pages normally go back to your allowance. A failure can still use part of it, and the page tells you when that happens.

## Weekly auto crawl

On Pro and Agency, switch on **Crawl weekly** and the site is crawled again every week. It is off until you turn it on. It uses the page limit of your last crawl, or 100 the first time, and it draws from the same monthly allowance. Free crawls on request.

## The issue table

Issues are grouped as errors, warnings and notices. One page can have more than one issue.

| Level | Issue |
|---|---|
| Error | Broken pages (4xx) |
| Error | Server errors (5xx) |
| Error | Missing title |
| Error | Canonical points to a broken page |
| Warning | Redirect chains |
| Warning | Duplicate titles |
| Warning | Duplicate descriptions |
| Warning | Missing description |
| Warning | Missing H1 |
| Warning | Several H1s |
| Warning | Not indexable (noindex, robots.txt or a header) |
| Warning | Canonical points to a redirect |
| Warning | Canonical chains |
| Warning | Orphan pages (in the sitemap, with no page linking to them) |
| Warning | Slow pages (over 3 seconds to load) |
| Notice | Thin pages (under 1,024 characters of content) |
| Notice | Long titles (over 65 characters) |
| Notice | Short titles (under 30 characters) |

Each row shows the count, how many are **new** since the last crawl and how many are **fixed**. New and fixed appear after a second crawl. Select a row to see the affected URLs, with status, title, word count and load time. You can limit the list to pages that are new since the last crawl.

**Download CSV** saves the pages that have issues, with each page's issues, status, title and load time. The dashboard keeps page details for your latest four crawls.

## Let the crawler in

The crawler follows `robots.txt`. A page that `robots.txt` blocks is not crawled, and it shows up as not indexable.

If a firewall, CDN or bot rule blocks the crawler, the crawl finishes with no pages and fails as blocked. A blocked crawl does not use your crawl pages. To fix it, allow this user agent, then run the crawl again:

```
Mozilla/5.0 (compatible; RSiteAuditor)
```

## MCP tools

Four tools on the [AEO Toolkit server](../reference/tools.md) run and read crawls. None of them uses AI checks. They use your crawl pages.

| Tool | What it does |
|---|---|
| `run_site_crawl` | Starts a crawl. Takes `domain` and `maxPages`. Workspace owners only. Above 500 pages it needs `confirm: "crawl-large-site"`, so a large crawl is a deliberate choice. |
| `get_crawl` | Status and results: pages crawled, issue counts, and what is new or fixed since the previous crawl. |
| `list_crawl_pages` | The URLs with one issue, paged, up to 200 a call. Pass an issue code from `get_crawl`, such as `http_4xx`. `onlyNew` limits it to new pages. |
| `set_auto_crawl` | Turns the weekly auto crawl on or off. Pro and Agency, owners only. |

## See also

- [Reading your audit report](reading-your-audit-report.md) for the AEO audit.
- [Dashboard tour](dashboard-tour.md) for the other pages.
