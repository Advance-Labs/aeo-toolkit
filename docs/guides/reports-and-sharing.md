---
title: Reports and sharing
description: >-
  Frozen AI visibility reports, report sections, share links, PDF and the monthly email on Pro and Agency, what stays Agency only, how long links last, and which pages download as CSV.
sidebar:
  order: 10
---

The **Reports** page freezes your AI visibility numbers for a month into a report. You can share it as a link, or save it as a PDF.

## What each plan gets

| | Free | Pro | Agency |
|---|---|---|---|
| Reports page, share links and PDF | No | Yes | Yes |
| Footer | n/a | "Made with AEO Toolkit", always shown | Your own brand, or none |
| Your logo and colour | No | No | Yes |
| ROI scorecards | No | No | Yes |
| Monthly report email you turn on yourself | No | Yes, off by default | Yes, off by default |
| Last month's reports built and emailed to the owners for you | No | No | Yes |
| "No expiry" share links | No | No | Yes |

On Pro, a report carries the AEO Toolkit mark and a **Made with AEO Toolkit** footer. Pro cannot hide it. White-label branding and the ROI scorecard stay on Agency. On Pro you make each report yourself, or you can turn on the monthly email (see below). On Agency the dashboard also builds last month's report on the 1st and emails the links to the workspace owners. That owner email is always on for Agency.

## What is in a report

Every report has your AI visibility numbers. It can also hold four more sections. A section shows only when there is data for it. We never show an empty one.

- **Google rankings.** Where the site ranked on Google for your tracked keywords at the end of the month. It shows how many are in the top 3 and top 10, the average position, how many moved up or down, and up to 15 keywords. It appears when you track keywords and at least one check ran by month end.
- **Backlinks.** Referring sites and backlinks, with a comparison to the month before. The newest report also shows new and lost links and the five strongest linking sites. A report for an older month leaves those out. It appears once the site has a backlink reading.
- **Traffic.** Clicks and impressions from Google Search for the weeks in the month, and estimated visits for your competitors. It appears when you have Search Console data for that month or competitor estimates.
- **Site health.** The newest finished crawl that ended by month end. It shows pages crawled, errors, warnings, notices, the on-page score and the top issues. It appears when a crawl finished by then.

Older reports do not change. The sections are frozen when you create the report. You can also make a report with the `create_report` tool. See [Tools](../reference/tools.md).

## Share links

A share link opens the frozen report without a sign-in. Anyone with the link can read it.

- **Expiry.** You pick 7, 30 or 90 days. The default is 90 days. **No expiry** is offered on Agency only.
- **Expired links.** An expired link shows as not found.
- **Turn off a link.** You can revoke a link at any time from Reports. Listing and revoking work on every plan.
- The PDF has the same footer rules as the link.

## Monthly report email

Pro and Agency can email last month's report to people you choose. It is **off by default**.

1. An owner opens Reports, adds up to 10 email addresses and picks a share link or a PDF.
2. Each new address gets one email that asks it to confirm. It gets reports only after it clicks the link.
3. On the 1st, we email last month's report to the confirmed addresses. Each address gets at most one email a month.

Every email has a turn-off link. When someone uses it, that address is removed and is never mailed again for the workspace. Only workspace owners can change the list. Any owner can switch the email off, on any plan. If a workspace drops below Pro, the email is switched off and stays off until you turn it on again.

Agency keeps its owner digest as well. On the 1st, Agency owners get one email with the links to last month's reports.

## CSV downloads

Some pages have a **Download CSV** button. These work on every plan.

- **Results.** The checks behind your visibility numbers.
- **Competitors.** The competitor standings.
- **Keywords.** Your keywords and their volumes.

The Google rankings tab, the Links tables and the Traffic page also download as CSV. See [Google rankings](google-rankings.md), [Backlinks](backlinks.md) and [Traffic](traffic.md).

### Export a dataset

You can download your Google rankings, links, traffic and crawl data as one CSV with the full stored history. It works on every plan for any member of the workspace.

```
GET /api/app/projects/<project-id>/export?dataset=<dataset>
```

You must be signed in. The endpoint uses your dashboard sign-in session, so call it from the browser while you are signed in. It does not accept an API key or an MCP token.

| `dataset` | `part` | What you get |
|---|---|---|
| `rankings` | none | Every Google rank check for your tracked keywords |
| `links` | `domains` (default), `changes`, `gap` | Referring sites, new and lost links, or the link gap |
| `traffic` | `weeks` (default), `competitors` | Weekly search traffic, or competitor traffic estimates |
| `crawl` | none | Pages from your newest finished crawl |

- **Extra options.** `domain` picks a competitor for `links` (`domains` and `gap`). `jobId` picks a crawl. Any other option is refused.
- **Row cap.** A file holds at most 10,000 rows. If more exist, the response has the header `X-Export-Truncated: true`.
- **Rate limit.** 10 exports a minute for each workspace. Past that you get a `429` with `rate_limited`.
- **Traffic by week.** The sessions column is read live from Google Analytics, so it is not stored.
- **Not found.** A project from another workspace, an unknown `part` or a missing crawl returns `404`.

## See also

- [Dashboard tour](dashboard-tour.md) for plans and pages.
- [How visibility is calculated](how-visibility-is-calculated.md) for what the report numbers mean.
