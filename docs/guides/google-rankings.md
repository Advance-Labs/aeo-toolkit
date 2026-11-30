---
title: Google rankings
description: >-
  How the Keywords page tracks where your site ranks on Google each week, per keyword and city, what "Not in top N" means, and the plan limits.
sidebar:
  order: 6
---

The Keywords page has two tabs. **Volume** shows search demand. **Google rankings** shows where your site ranks on Google for the keywords you choose. This page covers the second tab.

## What it shows

Each row is one keyword in one location. You see:

- **Position.** Where your site ranks now, such as `#4`.
- **Change.** Places gained or lost since the previous check.
- **Ranking page.** The page on your site that ranked.
- **Rivals.** Where each competitor ranks for the same keyword.
- **Google features.** Features on the results page, such as a local pack, a featured snippet, an AI Overview or People also ask.
- **History.** A trend line, with up to the latest 26 checks per keyword.

Rivals are the competitors in your project settings that are domains, such as `rival.com`. A competitor added as a plain name cannot be checked.

## How a check works

A check looks at one Google results page for the keyword, on desktop, from the location you chose. It records where your domain appears among the organic results. Each check looks 20 results deep on Free and 30 on Pro and Agency.

- **Weekly.** Every keyword is checked about once a week. A daily job picks up keywords that have not been checked in the last six days, so a big list may take a few days to catch up.
- **First check.** When you add a keyword, its first position appears within about a minute.
- **Check now.** Each row has a **Check now** button. It runs a fresh check right away. You can do this once a day per keyword, by UTC day. A second try the same day is refused. Adding a keyword already counts as that day's check.

## Locations

Pick where your customers search. You can choose the whole country or a city. Cities are Canadian: 30 of them, starting with London, Toronto, Ottawa and Hamilton. The same keyword in two locations is two rows, and each row counts toward your limit.

The country list is the same as the Volume tab, and it starts from your site's country.

## "Not in top N"

If your site is not found in the results checked, the row reads **Not in top 30** (or 20 on Free). It never reads 0 or last.

- It means your site was not in the first N organic results. It may rank lower.
- For the **Change** column, a missed check counts as one place below the depth. So moving from "Not in top 30" to `#12` shows as a gain, and falling out of the top 30 shows as a loss.
- Keywords that were not found are left out of the average position.

## How this differs from Search Console

Search Console shows an **average position** over every search people made. A rank check is one results page, one place, one day. Both are useful. They will not match, and a rank check is the one to use when you want to see a single page and your rivals.

## Plan limits

Google keywords are counted across the whole workspace, in all projects. The limit is checked when you add a keyword. Keywords you already track in the same location are not counted twice.

| | Free | Pro | Agency |
|---|---|---|---|
| Google keywords | 10 | 100 | 500 |
| Results checked per keyword | 20 | 30 | 30 |

If you pass the limit, the add is refused and the page offers an upgrade. Stopping a keyword on Google frees the slot. Its past checks stay.

Google rank checks do not use your AI engine checks.

## Export and MCP

**Download CSV** on the tab saves every keyword with its checks.

Three MCP tools on the [AEO Toolkit server](../reference/tools.md) cover rankings. None of them uses AI checks.

| Tool | What it does |
|---|---|
| `add_keywords` | Adds up to 20 keywords. With `google: true` it also tracks them on Google and checks them now. `location` takes a city such as "London, Ontario", or "Whole country". |
| `get_rank_history` | Position now, change, ranking page, rival positions and history. `keyword` limits it to one keyword. `weeks` sets how many checks to return, from 1 to 26. The default is 8. |
| `check_rank_now` | Runs one check for a keyword you track on Google. Once a day per keyword. It uses the market the keyword is tracked in. If the keyword is tracked in more than one market, pass `market`. |

## See also

- [Dashboard tour](dashboard-tour.md) for the other pages.
- [How visibility is calculated](how-visibility-is-calculated.md#the-keywords-page) for the Volume tab.
