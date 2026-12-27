---
title: Backlink and citation prospecting
description: >-
  Find where competitors earn links and mentions, turn your unlinked mentions into links, draft outreach, and confirm a link went live, using the aeo-research tools.
sidebar:
  order: 5
---

## Who it is for

A marketer or link builder who wants more third-party mentions, in the hope that answer engines cite the site more often.

## The job

Find credible sites worth approaching. Draft honest outreach. Confirm the links that land.

## Tools and skills

Six backlink tools on the **aeo-research** server, no sign-in and no key:

- `find_competitor_link_sources` approximates pages that link to a competitor, from free web-search signals. It is not a full backlink index.
- `find_mentions` splits mentions of a brand into linked and unlinked.
- `find_prospects` finds guest-post, resource-page and roundup targets for a topic.
- `check_page_history` returns a Wayback Machine timeline, so you can see whether a site is established.
- `extract_contact_info` reads emails and social handles from one page.
- `verify_page_links` checks whether a page links to your domain, with anchor text and `rel` values.

One more is on the signed-in **aeo-toolkit** server: `generate_outreach_email` drafts a short email with the AI provider key saved in your account.

**Limits.** `find_mentions` and `find_competitor_link_sources` get their results from web search. The results are approximate and are not a full backlink index. They will miss links that search does not surface, so treat what they return as leads and check each page yourself.

**Want index data instead?** If you have an AEO Toolkit account, the Links page and five link-index tools read a stored backlink index with history, including new and lost links and the sites that link to a competitor but not to you. See [Backlinks and the Links page](../guides/backlinks.md). Run `get_link_gap`, then pass those sites to `find_prospects`.

The search-backed tools draw on a small daily search budget per caller. When it runs out, the tool says to try again tomorrow, so choose targets before you spend it.

The method is in the [`aeo-citation-earning` skill](../../skills/aeo-citation-earning/SKILL.md).

## Steps

1. Compare citation rates (see [AI citations vs competitors](perplexity-citations-vs-competitors.md)) to find rivals that are cited where you are not.
2. Call `find_competitor_link_sources` on those rivals. Read the pages. Treat them as leads.
3. Call `find_mentions` with your brand and domain. Unlinked mentions are the easiest request.
4. Call `find_prospects` with your topic. Use `check_page_history` to drop link farms and brand-new sites.
5. Keep a prospect only if it is relevant, looks like a real publication and you have something worth linking to.
6. Run `extract_contact_info` on the target's own contact or team page only. Record where and when you found each contact and why they are relevant.
7. Draft with `generate_outreach_email`, then edit it by hand. Add the specific thing you liked on their page. Never send drafts unreviewed.
8. When a placement goes live, call `verify_page_links` and confirm the link, the anchor and the `rel` values.

## What you get

A ranked list of targets with the evidence for each, a draft email per target, and a verified yes or no for each link.

Everything except the draft works on the research server, which needs no sign-in.

![The two MCP servers. Six backlink tools are among the 7 on aeo-research, which needs no sign-in.](../assets/diagram-mcp-servers.svg)

## Limits

- No tool can promise a citation. Report before and after citation rates with the number of runs, as in the Perplexity use case.
- Contact harvesting must follow anti-spam law, for example CASL in Canada. Use a contact only for a reason tied to their content, identify yourself and honour opt-outs.
- If money or product changes hands, the link must carry `rel="sponsored"`.
- `generate_outreach_email` is only on the aeo-toolkit server. It uses the AI provider key saved in your account.
