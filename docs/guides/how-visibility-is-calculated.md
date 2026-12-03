---
title: How visibility is calculated
description: >-
  What each dashboard number means, how it is worked out, which engines are measured, why answers vary, and how the change since the last check and competitor share are computed.
sidebar:
  order: 3.5
---

The Visibility page in the dashboard shows five numbers. This page says what each one counts, so you can judge it for yourself. The product changes, so treat the live page as the authority if the two disagree.

## What gets counted

An **answer** is one check that came back. The dashboard asks each tracked question of each engine, and the engine's reply is the answer. Each answer is then read for three things:

- Does the text name your brand?
- Does one of the sources it cites sit on your domain?
- Where is your brand among the other tracked brands in the text?

Naming is matched against your brand terms, your site name and your domain. Text inside code blocks is ignored, so a brand that is also a code word is not counted by a code sample.

## The five numbers

| Number | In words | Notes |
|---|---|---|
| Visibility | Answers that name or link you, divided by answers | Counts a name in the text or a link to your site. Either one is enough. |
| Cited | Answers that link your site, divided by answers | A stricter test. Being named in the text does not count. |
| Average position | The mean of your rank, over the answers that name you | 1 is first. Lower is better. Shown only when an engine ranks you. |
| Win rate | Answers that name you first, divided by answers | First among the brands you track, not first among every company. |
| Answers | Checks that came back | The base for the other four. |

Two details change how you read these.

- **Position counts only tracked brands.** Your rank is your place among you and the competitors you listed, in the order they appear in the text. It is not your place among every company the engine mentions.
- **Failed checks are left out.** If an engine errors or times out, that check is refunded and does not count as an answer. A failure never lowers your visibility. The Answers tile shows how many failed.

## Which engines are measured

| Engine | How it answers |
|---|---|
| Perplexity | Perplexity's own search answer |
| GPT | A GPT model that is given a Perplexity web-search tool |
| Gemini | A Gemini model that is given a Perplexity web-search tool |
| Claude | A Claude model that is given Anthropic's own web-search tool, the same search the Claude app uses |
| Google AI Overviews | Google's AI summary at the top of search results |
| Google AI Mode | Google's AI Mode answer |

GPT, Gemini and Claude are not the ChatGPT, Gemini and Claude apps. Each one is a model run through an API, with a search tool to look up live pages before it answers. The number tells you whether that model names you when it has search results in front of it. It does not tell you what a person sees in the consumer app.

Which engines run on your workspace can change. The Visibility page shows the ones that answered. The filter at the top narrows every number on the page to one engine.

## One answer per question, per engine, per run

Each run asks every active question once on every engine. One question on four engines is four answers.

Answers vary from one run to the next. Ask the same question twice and the engine may name different brands. So one run is a sample, not a fact. A move of a few points between two runs can be noise.

The page treats a move smaller than one answer as noise. If you have 24 answers, one answer is about 4 points. A change under that reads as "steady". Judge the trend over several runs, not the last pair.

## The change since the last check

The arrows on the tiles and the verdict sentence compare the latest finished run with the one before it.

The comparison uses only the engines that answered in both runs. Say the last run used three engines and this run used five. The change is worked out on the three they share. This keeps a new engine from looking like a jump in visibility.

If the two runs share no engine, there is no change to show. While a run is still filling in, the page describes the last finished run, because a half-finished run would look like a collapse.

## Competitor share

Each competitor you list is read the same way as you are. A competitor counts as named when its name is in the answer text, or when its domain is among the sources.

A competitor's share is the answers that name it divided by all answers. It is the same measure as your Visibility, so the two are fair to compare. The Competitors page and the chart use this rule.

Only competitors you track are scored. A brand the engine names that is not on your list does not appear in the standings.

## The Keywords page

The Keywords page is not part of the visibility calculation. It shows weekly search demand for keywords you choose.

- **Bing is measured.** The Bing column is real Bing search impressions for the keyword in its market, for the latest week. The change is against the week before.
- **The AI column is an estimate.** No AI company publishes how many questions people ask. The dashboard takes the Bing number and multiplies it by a share that depends on the keyword's intent, such as a question, a comparison or a local search. The shares are set low on purpose. Treat the number as a rough size, not a count.
- **You can track up to 50 keywords per project.**
- **You do not need to connect your own Bing Webmaster account** to see the Bing column. The numbers come from Bing's keyword data for the market you pick. Connecting Bing Webmaster is for the Indexing page and the Bing tools in the MCP server.

## See how a number was worked out

Every number on the Overview and Visibility pages has an **i** that shows its formula. Next to the **i** is a small list button, **Show the numbers behind** that number. It opens a drawer called **How this is calculated**. The drawer shows:

- The formula, filled in with your own counts, such as "21 of 54 answers named or linked you".
- The run it used, and which engines were counted.
- How many checks were left out because an engine errored.
- A note when the sample is small. Under 20 answers, one answer moves a rate by 5 points or more.
- The edge rules for that number, and the method version.

The same drawer opens from the competitor share in the Standings panel. It reads the latest finished run unless the page is showing a different one.

The Audits page has a **Why this score** list on each report. It lists the rules that failed, grouped by severity.

In an MCP client, the `explain_metric` tool on the [AEO Toolkit server](../reference/tools.md) returns the same breakdown. Give it a `domain` and a `metric`: `visibility`, `cited`, `position`, `winRate` or `competitorShare`. It is read-only and uses no checks.

## Changelog

The method version is shown in the drawer and in `explain_metric`. It changes when the meaning of a number changes.

- **2026-11-29.** Added the "How this is calculated" drawer and `explain_metric`. The five formulas are the same. One edge rule now works the same on every page: a check whose error is empty counts as an answer.

## See also

- [Dashboard tour](dashboard-tour.md) for what each page contains.
- [Google rankings](google-rankings.md) for the Google positions tab, which is separate from visibility.
- [Buyer questions](buyer-questions.md) for what the engines are and are not.
- The `aeo-visibility-tracking` agent skill for how to choose prompts and set a baseline.
