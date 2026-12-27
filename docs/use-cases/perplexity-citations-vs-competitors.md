---
title: AI citations vs competitors
description: >-
  How an in-house SEO checks whether AI answers cite their brand for buyer questions, compared with named competitors, using the aeo-toolkit tools.
sidebar:
  order: 2
---

## Who it is for

An in-house SEO or marketer who wants to know whether AI answers cite their site for the questions buyers ask, and how that compares with competitors.

## The job

Build a fixed set of buyer prompts. Take a baseline. Compare citation share with competitors. Re-measure after you ship fixes.

## Tools and skills

All on the **aeo-toolkit** server, signed in with your AEO Toolkit account:

- `discover_ranking_prompts` suggests prompts for a domain and topic. It runs no checks.
- `get_visibility_report` checks 1 to 5 prompts across the AI engines for a site.
- `check_ai_visibility` checks one prompt for one site.

These run on the engines your workspace uses, count against your monthly checks and are saved to your dashboard. You paste no key. They were also on the aeo-research server until 2026-12-27, with your own Perplexity key; that server now takes no keys.

The method is in the [`aeo-visibility-tracking` skill](../../skills/aeo-visibility-tracking/SKILL.md).

## Steps

1. Write 15 to 30 prompts from real customer questions. Add candidates from `discover_ranking_prompts`, then review them. Mix problem, comparison, category and a few branded prompts.
2. Freeze the list and date it. Changing prompts between runs breaks the comparison.
3. Run `get_visibility_report` with your domain and the prompts, up to 5 at a time. Record, per prompt and engine, whether you were cited and at what rank.
4. Run the same set once or twice more the same week. The gap between runs is your noise floor.
5. For the prompts that matter, run the same report for each competitor's domain. Compare how many prompts each domain is cited for across the set, not a single answer.
6. Fix the site, then re-run the frozen set every week or two. Log each fix with its date.

## What you get

- A citation count with its denominator, for example "cited in 9 of 24 prompts".
- The rank of each citation.
- A competitor comparison for the prompts you chose.

The dashboard keeps the same question over time. In this sample workspace, a ranking shows how many of 24 answers named each domain, and a panel lists runs that came from an MCP client.

![A sample dashboard: a ranking of domains by how many of 24 answers named them, labelled You, Competitor or Editorial, above a list of checks run from an MCP client with per-engine results.](../assets/dashboard-sample-workspace.webp)

## Limits

- One call is one sample. Answers vary, so judge a change only against your own noise floor.
- "Cited" means a URL on your host appears in the answer's citation list. It does not mean the answer recommends you.
- Report branded and unbranded prompts separately. Branded prompts inflate a blended rate.
- Name the engine with each result. What each one measures is in [Buyer questions](../guides/buyer-questions.md#which-ai-engines-does-it-measure).
