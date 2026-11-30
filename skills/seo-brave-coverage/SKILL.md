---
name: seo-brave-coverage
description: Check whether a site's pages are in Brave Search's index, track that coverage over time, and get missing pages submitted. Use when someone asks "are we on Brave", "is Brave indexing our pages", "why doesn't Claude find our page", "does Claude use Brave", "submit to Brave", "Brave webmaster tools", or "Brave sitemap". Requires the aeo-toolkit MCP server, signed in to an AEO Toolkit account with the site added as a project.
---

# Brave Search coverage

Claude's web search reads Brave Search's index, and other assistants draw on it too. A page Brave has not
indexed cannot be cited in those answers, however well it ranks on Google or Bing. Brave is a separate
index: being on Google or Bing, or submitting through IndexNow, does not put a page in Brave.

## What Brave does not have

Set expectations before running anything:

- **No webmaster console, no sitemap intake, no IndexNow.** Nothing can submit pages to Brave by API.
- **The only way to submit is a form** at https://search.brave.com/submit-url, one URL at a time, done by a person.
- Brave finds pages mainly through its own crawler and links from pages it already knows, so links from
  other sites (see `aeo-citation-earning`) and crawler access (see `aeo-ai-crawler-access`) are the lasting fixes.

## Steps

1. **Read the history first; it's free.** `brave_coverage` (`domain`) returns saved checks, newest first:
   how many pages were indexed out of how many checked, and which were not found. It runs no Brave query.
   No history means nobody has checked yet and the daily run is off.
2. **Is the site there at all?** `brave_index_check` with only `domain` samples what Brave has from the
   site. No pages at all means a site-level problem: robots.txt blocking Brave's crawler, a new domain,
   or no links pointing to it. Fix access first (`aeo-ai-crawler-access`), then submit the home page by hand.
3. **Check specific pages.** `brave_index_check` with `urls` (up to 10, on the site's own host) returns each
   page as indexed, not found, or unknown. Unknown means the Brave request failed: retry later, and don't
   tell anyone to resubmit it. Each call counts against the user's daily web-search budget, so pick the pages
   that matter (money pages, new posts, pages that should be cited) instead of looping over the sitemap.
4. **Turn on the daily run** on the dashboard Indexing page if it is off. Each morning it checks a few
   sitemap pages, a different set each day, into the same history, so `brave_coverage` shows the trend
   without spending the user's budget.
5. **Hand over the missing list.** For each page that is not found, give the user the URL and the submit
   form link. Don't claim it was submitted: you cannot submit it.

## How to read the result

| Result | Reading |
|---|---|
| Sample empty, no errors | Brave has nothing from the site. Check robots.txt and links before anything else. |
| A few pages not found | Usually new or thinly linked pages. Submit by hand and add internal links (`aeo-site-structure`). |
| Same pages not found for weeks | Brave crawled them and passed, or can't reach them. Check the page renders without JavaScript (`aeo-server-rendering`) and isn't noindexed (`aeo-indexability`). |
| Unknown / check failed | Brave's API errored. Not a finding. |

The daily run checks a rotating set of pages, so the indexed fraction moves with whichever pages were checked
that day. Read the "not found" URLs, not the fraction alone.
