---
title: Dashboard tour
description: >-
  What the hosted AEO Toolkit dashboard contains and what each plan allows, taken from the public sample workspace and the pricing page.
sidebar:
  order: 3
---

The dashboard asks your buyer questions of AI engines on a schedule and records whether you are named. This tour uses only public material: a sample workspace shown on the [MCP page](https://aeo.advancelabs.dev/mcp), the [sample audit](https://aeo.advancelabs.dev/tools/audit/sample) and the [pricing page](https://aeo.advancelabs.dev/pricing). It does not show a real account. The product changes, so treat the live pages as the authority.

## The sample workspace

The frame below is from the walkthrough video on the MCP page. The workspace is called Acme Studio and the domains use `.example`, so nothing in it is real customer data.

![The dashboard for a sample workspace. A sidebar lists Overview, Results, Prompts, Competitors, Audits, Tools, MCP and Settings. The main panel ranks acme.example against competitor and editorial domains by how many of 24 answers named each, then lists a run that came from an MCP client.](../assets/dashboard-sample-workspace.webp)

### The sidebar

The frame above is from an earlier layout, so its sidebar is shorter than the one below. The sidebar now has these groups. Pages marked Agency show only on the Agency plan.

| Group | Page | What it is for | Plan |
|---|---|---|---|
| Top | Clients | Every site you manage, in one list | Agency |
| Top | Overview | The workspace at a glance | All |
| Track | Visibility: Results | Who the engines named for your questions | All |
| Track | Visibility: Prompts | The buyer questions you track | All |
| Track | Visibility: Competitors | The other domains you track against | All |
| Track | Demand: AI demand | AI-assistant fetches of your pages, measured by the crawler collector | All |
| Track | Demand: Keywords | Weekly search demand for keywords you choose | All |
| Track | Site health: Audits | Saved site audits | All |
| Track | Site health: Indexing | Tell search engines about pages the day they change | All |
| Act | Schedule | Every scheduled check on one calendar, in UTC | All |
| Act | Grow: Prospects | Prospect workspaces for one-off snapshots | Agency |
| Act | Grow: Reports | Frozen monthly AI visibility reports to share with clients | Agency |
| Act | Grow: ROI | A monthly client scorecard: fees, claimed revenue and an AI session floor | Agency |
| Act | Tools | The audit tools: SEO audit, E-E-A-T scanner, llms.txt generator, Authority checker, Backlink graph and GA4 + GSC chat | All |
| Footer | Settings | Project, Connections, MCP, API, Team, Brand, Usage, Plan and billing, Account | All |

On Free and Pro the Grow group is hidden, because all of its pages are Agency pages. How the numbers on Results are worked out is in [How visibility is calculated](how-visibility-is-calculated.md).

### Results

The ranking lists each domain, a label (You, Competitor or Editorial) and how many of the answers named it. In the sample, `acme.example` is named in 12 of 24 answers, 50 percent. A competitor is named in 13 of 24.

### Runs from your MCP client

The lower panel, **From your MCP client**, lists checks you ran from Claude or Cursor with the [aeo-toolkit server](where-to-find-and-install.md). Each row shows the question and, per engine, whether the brand was named and linked. These are kept apart from the scheduled numbers above them, which cover dashboard runs only.

### Keywords

The Keywords page tracks weekly search demand for the keywords you add.

- **Bing** is real Bing search impressions for the keyword in its market, for the latest week, with the change against the week before.
- **AI** is an estimate. It is built from the Bing number and the keyword's intent. No AI company publishes question volume, so read it as a rough size.
- You can track up to 50 keywords per project. Keywords you add are saved even if volumes are not ready yet, and they fill in on the next refresh.
- You do not need your own Bing Webmaster connection for this page.

[How visibility is calculated](how-visibility-is-calculated.md#the-keywords-page) has the detail.

## Plans and limits

![The three plans on the pricing page: Free at 0 dollars, Pro at 29 dollars a month and Agency at 99 dollars a month, each with a list of what it includes.](../assets/pricing-plans.webp)

On 2026-11-17 the pricing page listed these limits.

![The plans side by side: sites, questions per site, engine checks a month, question suggestions, saved site audits, seats and the Agency-only features.](../assets/pricing-limits.webp)

Two ideas explain the table.

- **One check is one question asked of one engine.** The engines are Perplexity, GPT and Gemini. A scheduled question uses three checks per run. Free runs weekly and Pro and Agency run daily.
- **Allowances reset on the 1st of each month, UTC.**

Agency adds white-label client reports, shared as a link or a PDF, prospect workspaces for one-off snapshots and a Clients page that lists every site in one place. Seats are shared across a workspace.

## Where the audit fits

The dashboard keeps saved site audits, and each plan caps how many you can save a month. The free SEO audit tool on the Tools page crawls up to 50 pages. The Audits page crawls up to 10 pages from the URL you give it, the same as the MCP `analyze_website_aeo` tool. Both run the 44-check engine. The [sample report](https://aeo.advancelabs.dev/tools/audit/sample) shows the finished layout, including the before and after view. [Reading your audit report](reading-your-audit-report.md) explains the numbers on it.

## What this tour does not cover

It does not show the Settings screens, the project connections for Google and Bing, or billing. Those need an account, and this page was written without one. Sign in and open Settings to see them.
