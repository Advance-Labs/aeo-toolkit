---
'@advance-labs/types': patch
'@advance-labs/html-parser': patch
'@advance-labs/crawler': patch
'@advance-labs/scoring': patch
---

Audit accuracy fixes found by auditing advancelabs.dev with its own toolkit. The favicon check now accepts an icon declared with `<link rel="icon">` (or `apple-touch-icon`) that resolves, instead of probing only the legacy `/favicon.ico` path; html-parser exposes it as `MetaTags.icon`. `aeo.article-author-schema` now applies only when the audited pages include something article-like (`og:type=article`, existing Article markup, or a `/blog/<slug>`-style URL), so service sites are no longer told to mark non-articles up as Articles.
