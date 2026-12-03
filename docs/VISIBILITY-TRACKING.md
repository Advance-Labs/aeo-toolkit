---
title: Visibility tracking
description: >-
  The off-page companion to the audit: proving over time that AI engines actually cite a site, not just that it is built to be cited.
---

The AEO Toolkit answers **"is this site built to be cited?"** It crawls a site, scores it
against the 44 technical SEO and AEO checks (plus a separate 14-signal E-E-A-T scan), and renders a
scorecard. That is a **point-in-time, on-page diagnostic**.

It does **not** answer the question a site owner cares about most: **"is it working? Are the AI
engines now citing me for the questions my customers ask, and is that improving?"** That is an
**off-page, over-time outcome**, and it lives in a separate companion system: the
**AEO Visibility Tracker**.

This page explains what the tracker is, why it lives outside this repo, and how the two systems
fit together.

> **Where the code lives:** the tracker is closed-source hosted tooling and is not in this repo.
> This repo (the toolkit) stays a clean, public, Apache-2.0 audit suite.

---

## Two halves of one job

| | **AEO Toolkit (this repo)** | **Visibility Tracker (hosted service)** |
|---|---|---|
| Question | Is the site *built* to be cited? | Is the site *actually* being cited, over time? |
| Layer | On-page (the site itself) | Off-page (the AI engines' answers) |
| Method | Crawl → 44-check score → PDF | Ask AI engines the questions customers ask → record named, cited and rank |
| Cadence | Point-in-time (per audit) | Recurring (weekly on Free, daily on Pro and Agency) |
| Output | Scorecard + prioritized fixes | Visibility, cited, average position and win rate, with the change since the last run |
| Role | Baseline + the fix list | Proof the fixes moved the needle |

The **toolkit audit** sets the baseline score and the list of fixes; the **tracker** shows, week
over week, whether that work changed what the AI engines actually say.

---

## How the tracker works

For each tracked site, question and engine, it asks an AI search engine the questions that site's
customers type ("best HVAC in London Ontario"), then reads the answer:

- **named or linked**: is the business named in the answer text, or is its site among the cited
  sources? Either counts toward **visibility**.
- **cited**: is the business's own site among the cited sources?
- **rank**: its 1-based position among the tracked brands named in the text (`null` if it was only
  matched by a source URL, because a footnote citation is not a recommendation ranking). The
  average of this is **average position**, and the share of answers where it is 1 is the
  **win rate**.
- **competitors**: which tracked competitors were named instead.
- **sources / excerpt**: evidence, meaning the citation URLs and a snippet around the mention.

Each check is one timestamped row. Diffing the history yields the before and after.

**Engines:** Perplexity, GPT, Gemini and Claude, plus Google AI Overviews and Google AI Mode. GPT and
Gemini answer through a Perplexity web-search tool and Claude through Anthropic's own web search, so
they are not the consumer apps. Each row records which engine answered.

**Cadence:** a scheduled run (weekly on Free, daily on Pro and Agency), plus ad-hoc runs for
backfills and reports.

The formulas, and how the change since the last check and competitor share are worked out, are in
[How visibility is calculated](guides/how-visibility-is-calculated.md).

---

## The join point: `audit_score`

The tracker's schema reserves an `audit_score` column to bridge the two systems. A planned
enhancement runs this toolkit's `@advance-labs/scoring` on each tracked site per run and logs the
**on-page score** next to the **off-page citation result**, so one table could tell the whole story,
for example an AEO score that rises while visibility rises over the same weeks.

The audit explains *why*; the tracker shows *whether*.

---

## See also

- This repo: [Architecture](ARCHITECTURE.md) and `packages/scoring`, the audit engine the
  baseline is built on.
- The hosted service: [advancelabs.dev/services/ai-visibility](https://advancelabs.dev/services/ai-visibility).
