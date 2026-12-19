---
"@advance-labs/scoring": patch
---

`aeo.article-author-schema` no longer fails when the crawled sample holds no article. It applies only when a page has Article markup or `og:type` article, and a failure now lists the article pages that lack Article markup with a Person author.
