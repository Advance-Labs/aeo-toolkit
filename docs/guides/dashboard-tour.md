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

The frame above is from an earlier layout, so its sidebar is shorter than the one below. The sidebar now has these groups. A plan name in the last column means the page shows only on that plan and up.

| Group | Page | What it is for | Plan |
|---|---|---|---|
| Top | Clients | Every site you manage, in one list | Agency |
| Top | Overview | The workspace at a glance | All |
| Track | Visibility: Results | Who the engines named for your questions | All |
| Track | Visibility: Prompts | The buyer questions you track | All |
| Track | Visibility: Competitors | The other domains you track against | All |
| Track | Demand: AI demand | AI-assistant fetches of your pages, measured by the crawler collector | All |
| Track | Demand: Keywords | Two tabs: weekly search demand (Volume) and Google rankings | All |
| Track | Demand: Traffic | Your Search Console and Google Analytics traffic, and estimated competitor traffic | All |
| Track | Site health: Audits | Two tabs: the saved AEO audit and the Full crawl | All |
| Track | Site health: Indexing | Tell search engines about pages the day they change | All |
| Track | Links | Backlinks to your site and to competitors, with new and lost links | All |
| Act | Schedule | Every scheduled check on one calendar, in UTC | All |
| Act | Grow: Prospects | Prospect workspaces for one-off snapshots | Agency |
| Act | Grow: Reports | Frozen monthly AI visibility reports, as a share link or a PDF | Pro |
| Act | Grow: ROI | A monthly client scorecard: fees, claimed revenue and an AI session floor | Agency |
| Act | Tools | The audit tools: SEO audit, E-E-A-T scanner, llms.txt generator, Authority checker, Backlink graph and GA4 + GSC chat | All |
| Footer | Settings | Project, Connections, MCP, API, Team, Brand, Usage, Plan and billing, Account | All |

On Free the Grow group is hidden. On Pro it shows only Reports, because Prospects and ROI are Agency pages. How the numbers on Results are worked out is in [How visibility is calculated](how-visibility-is-calculated.md).

### Results

The ranking lists each domain, a label (You, Competitor or Editorial) and how many of the answers named it. In the sample, `acme.example` is named in 12 of 24 answers, 50 percent. A competitor is named in 13 of 24.

### Runs from your MCP client

The lower panel, **From your MCP client**, lists checks you ran from Claude or Cursor with the [aeo-toolkit server](where-to-find-and-install.md). Each row shows the question and, per engine, whether the brand was named and linked. These are kept apart from the scheduled numbers above them, which cover dashboard runs only.

### Keywords

The Keywords page has two tabs. **Volume** tracks weekly search demand for the keywords you add. **Google rankings** tracks where your site ranks on Google for them, covered in [Google rankings](google-rankings.md).

- **Bing** is real Bing search impressions for the keyword in its market, for the latest week, with the change against the week before.
- **AI** is an estimate. It is built from the Bing number and the keyword's intent. No AI company publishes question volume, so read it as a rough size.
- You can track up to 50 keywords per project. Keywords you add are saved even if volumes are not ready yet, and they fill in on the next refresh.
- You do not need your own Bing Webmaster connection for this page.

[How visibility is calculated](how-visibility-is-calculated.md#the-keywords-page) has the detail on the Volume tab.

### Links

The Links page shows the sites that link to yours, with new and lost links and a comparison with your competitors. It reads from a backlink index, not from web search. See [Backlinks and the Links page](backlinks.md).

### Traffic

The Traffic page shows your Search Console clicks, your Google Analytics sessions and the visits that come from AI answers. It also estimates competitor traffic with a model. See [Traffic](traffic.md).

### Reports

Pro and Agency can freeze a report and share it as a link or a PDF. Pro reports carry the AEO Toolkit footer. See [Reports and sharing](reports-and-sharing.md).

## Plans and limits

![The three plans on the pricing page: Free at 0 dollars, Pro at 29 dollars a month and Agency at 99 dollars a month, each with a list of what it includes.](../assets/pricing-plans.webp)

On 2026-11-17 the pricing page listed these limits.

![The plans side by side: sites, questions per site, engine checks a month, question suggestions, saved site audits, seats and the Agency-only features.](../assets/pricing-limits.webp)

Two ideas explain the table.

- **One check is one question asked of one engine.** The engines are Perplexity, GPT, Gemini and Claude. A scheduled question uses four checks per run, and each plan's allowance is sized for four. Free runs weekly and Pro and Agency run daily.
- **Allowances reset on the 1st of each month, UTC.**

Pro adds shareable reports and PDF, with the AEO Toolkit footer. Agency adds white-label branding, ROI scorecards, prospect workspaces for one-off snapshots and a Clients page that lists every site in one place. Seats are shared across a workspace.

The table below lists the limits for the newer pages. The screenshots above were taken before these existed, so the pricing page is the authority.

| | Free | Pro | Agency |
|---|---|---|---|
| Google keywords across the workspace | 10 | 100 | 500 |
| Google results checked per keyword | 20 | 30 | 30 |
| Competitors on the Links page | 0 | 3 | 5 |
| Referring domains listed | 25 | 100 | 100 |
| Competitors with traffic estimates | 1 | 3 | 5 |
| Traffic estimate history | Current month | 12 months | 12 months |
| Pages in one full crawl, up to | 50 | 500 | 1,000 |
| Crawl pages a month | 100 | 3,000 | 10,000 |
| Weekly auto crawl | No | Yes | Yes |
| Reports, share links and PDF | No | Yes | Yes |
| White-label branding, ROI, "No expiry" links | No | No | Yes |

CSV downloads on Results, Competitors and Keywords work on every plan. The Managed plan has the same limits as Agency on these rows.

## Where the audit fits

The dashboard keeps saved site audits, and each plan caps how many you can save a month. The free SEO audit tool on the Tools page crawls up to 50 pages. The **AEO audit** tab on Audits crawls up to 10 pages from the URL you give it, the same as the MCP `analyze_website_aeo` tool. Both run the 44-check engine. The **Full crawl** tab crawls the whole site, up to your plan's limit, for broken links, redirects, duplicate titles and similar problems. It does not change the AEO score. See [Full site crawl](full-site-crawl.md). The [sample report](https://aeo.advancelabs.dev/tools/audit/sample) shows the finished layout, including the before and after view. [Reading your audit report](reading-your-audit-report.md) explains the numbers on it.

## What this tour does not cover

It does not show the Settings screens, the project connections for Google and Bing, or billing. Those need an account, and this page was written without one. Sign in and open Settings to see them.
