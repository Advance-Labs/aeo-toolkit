# @advance-labs/scoring

## 0.6.2

### Patch Changes

- ff9ff68: `aeo.article-author-schema` no longer fails when the crawled sample holds no article. It applies only when a page has Article markup or `og:type` article, and a failure now lists the article pages that lack Article markup with a Person author.

## 0.6.1

### Patch Changes

- 78c4101: Rule fix-guide URLs now point at advancelabs.dev/docs/aeo-toolkit (the docs moved off docs.advancelabs.dev; the old URLs 301).

## 0.6.0

### Minor Changes

- 8d1598b: Fix seven scoring rules that passed or failed for the wrong reason:
  - Organization subtypes (`Corporation`, `NGO`, `Restaurant`, ...) now count for `aeo.organization-schema`, `eeat.auth.organization-schema` and `aeo.entity-identity-consistent`. New export `ORGANIZATION_TYPES` / `isOrganizationType` from `@advance-labs/types`.
  - `aeo.article-author-schema` is checked per page: every page with Article markup needs a Person.
  - `tech.structured-data-present` no longer counts a JSON-LD block that fails to parse.
  - `aeo.ai-bots-allowed` fails only when a search or user-fetch bot is blocked (`SEARCH_AI_BOTS`). Blocking only training bots passes.
  - `aeo.question-headings` needs question headings on a quarter of pages; `aeo.breadcrumbs` needs breadcrumbs on half of the non-root pages.
  - `eeat.expertise.about-page`, `eeat.trust.contact-page` and `eeat.trust.privacy-terms` match on title or h1 as well as URL, and a parsed page needs 50+ words.
  - The generated `sitemap.xml` template no longer stamps today's date as every `lastmod`.

### Patch Changes

- Updated dependencies [8d1598b]
  - @advance-labs/types@0.6.0

## 0.5.0

### Minor Changes

- 31f8cd0: Findings now carry `guideUrl`: the rule's fix guide on docs.advancelabs.dev, which links to the agent skill that owns the rule. `docsUrl` still points at the primary source. Also exports `ruleGuideUrl(id)` for consumers that build their own findings, such as E-E-A-T signals.

### Patch Changes

- Updated dependencies [31f8cd0]
  - @advance-labs/types@0.5.0

## 0.4.1

### Patch Changes

- c4f218e: `tech.canonical-present` no longer asks `noindex` pages for a canonical (its own text says "every indexable page"). `tech.canonical-resolves` and `tech.indexable` still see noindex pages. Found auditing aeo.advancelabs.dev, where `/login` (noindex, nofollow) failed the rule.

## 0.4.0

### Minor Changes

- 333a915: Stop scoring pages that opt out of indexing. Pages marked `noindex` (meta robots or `X-Robots-Tag`) are left out of per-page rule scoring (titles, descriptions, thin content, headings, Open Graph, structured data, ...) and listed in the new `AuditReport.excludedPages` (`reason: 'noindex'`); they still count in `pagesCrawled`. Rules that inspect indexability opt back in with the new `Rule.includesNoindexPages`: `tech.indexable` (now ignores a noindex page the sitemap deliberately leaves out, still flags the homepage, any listed noindex page, and every noindex page when there is no sitemap), `tech.canonical-present` and `tech.canonical-resolves`. If every page is noindex nothing is excluded.

### Patch Changes

- 6fedb90: Grade the rounded overall score, so the letter grade always matches the number shown. A raw 59.7 displayed as 60 but graded F (seen on amazon.com and adidas.com), and 79.6 displayed as 80 but graded C.
- Updated dependencies [333a915]
  - @advance-labs/types@0.4.0

## 0.3.2

### Patch Changes

- d6e9f7d: README: add an install line and the Apache-2.0 licence line.
- 48b9519: Correct the README: 31 technical SEO and 13 AEO rules (44 in `auditRules`), 14 E-E-A-T signals, and a current version in the usage example.
- Updated dependencies [d6e9f7d]
  - @advance-labs/types@0.3.1

## 0.3.1

### Patch Changes

- 1689a91: Stop scoring ordinary redirects as redirect loops, and crawl the site where it actually lives.

  `tech.no-redirect-loops` (critical) seeded its visited set with the page's own URL, but the crawler records that URL as the first hop of every redirect chain. Every page that redirected at all, including a plain http -> https or apex -> www hop, failed the rule. A loop is now a URL that answers with a redirect twice.

  `crawl` now resolves the root first. When it redirects to the same site on another origin (http -> https, example.com <-> www.example.com), the crawl, robots.txt, sitemaps and link scope use that origin. Before, every link on the real pages was off-origin, so the crawl stopped after one page, and an http root scored as "not served over HTTPS". `CrawlResult.rootUrl` is the resolved root. A path-only redirect (`/` -> `/home`) or a redirect to another site keeps the requested URL.

## 0.3.0

### Minor Changes

- b700d8e: Detect client-side rendering and stop misdiagnosing it as thin content.

  `ContentSignals` gains `scriptCount` and `hasEmptyAppShell`, and a new AEO rule
  (`aeo.content-server-rendered`) fails pages that serve an empty app shell.

  Previously a JavaScript-rendered page failed `tech.content-not-thin`, so the report told the
  owner to write more content when the actual problem was that their content never reaches a
  crawler. Same symptom, opposite fix. The new rule separates them and says so explicitly in
  its detail text.

  Detection was hardened after adversarial review found three defects: a false positive on
  short server-rendered pages carrying an unrelated empty mount div, a false negative on the
  most common client-rendered page of all (a shell holding `Loading...`), and missed mount
  points for Gatsby, Nuxt, Quasar and Svelte. All three are covered by regression tests.

  **Semver note.** `scriptCount` and `hasEmptyAppShell` are REQUIRED fields, so any code that
  constructs a `ContentSignals` breaks at compile time. On a 1.x package that would be a major
  bump. These are 0.x, where the convention allows breaking changes in a minor, and they were
  first published less than a day ago, so `minor` is the deliberate choice rather than an
  oversight. Code that only reads `ContentSignals` is unaffected.

  They are required rather than optional on purpose: an optional field would default to
  "never client-rendered" at every construction site that forgot it, which is silently the
  wrong answer for the exact case this rule exists to catch.

- da9de33: Three new scoring rules (54 → 57): `tech.charset-declared` (#10), `aeo.content-freshness` (#11), and `tech.hreflang-valid` (#12). To support hreflang validation, `ParsedHtml` gains an optional `hreflangs` field and the parser a new `extractHreflangs` helper — both additive, no breaking changes.

### Patch Changes

- Updated dependencies [b700d8e]
- Updated dependencies [da9de33]
  - @advance-labs/types@0.3.0

## 0.2.2

### Patch Changes

- f62532a: Add an `author` field and point `homepage` at the documentation site.

  Every package published with `author: null` and a `homepage` aimed at the GitHub
  readme, so nothing on npmjs.com named a human or linked back to advancelabs.dev.
  `author` is now `Lucas Krawczak <lucas@advancelabs.dev> (https://advancelabs.dev/lucas)`
  and `homepage` is `https://docs.advancelabs.dev/aeo-toolkit` — a developer landing
  from npm gets the docs rather than a repo readme.

  This also makes the npm profile a corroborating identity source. The site treats
  `sameAs` as an entity-CONFIRMATION signal, only worth asserting once the target
  corroborates the claim; with no author field, npm confirmed nothing. After this
  ships, the package pages name the author and link the domain, and the relationship
  is two-way.

  No source changes.

- Updated dependencies [f62532a]
  - @advance-labs/types@0.2.2

## 0.2.1

### Patch Changes

- f0890cc: Republish under Apache-2.0, and add discovery keywords.

  The repo relicensed from MIT to Apache-2.0 in `7f9cb3e`, but that commit carried no
  changeset, so it never triggered a release. Every published 0.2.0 tarball still ships
  `"license": "MIT"` and a full MIT `LICENSE` file, while the repo, website, `llms.txt` and
  `SECURITY.md` all say Apache-2.0. A developer reading the repo and then installing the
  package receives different terms than the ones advertised.

  This changeset exists to move that correction onto the registry. No source code changes.

  `patch` is deliberate: the code is identical, and on 0.x a `^0.2.0` range accepts 0.2.x but
  NOT 0.3.0 — so a patch reaches existing consumers automatically, where a minor would strand
  them on the MIT build. npm cannot retroactively amend 0.2.0; anyone already on it keeps MIT
  until they upgrade.

  Also adds a `keywords` array to each package. All six previously had none, so they were
  undiscoverable via `npm search` and carried no topic chips on npmjs.com.

- Updated dependencies [f0890cc]
  - @advance-labs/types@0.2.1

## 0.2.0

### Minor Changes

- cc35cb4: First npm release. These six packages move from workspace-internal to published under the
  `@advance-labs` scope, so they can be installed without cloning the monorepo.

  Scope note: the packages were previously named `@aeo/*`. That scope was unavailable on npm,
  so everything moved to `@advance-labs`. Nothing had been published under the old name, so no
  existing installs break.

### Patch Changes

- Updated dependencies [cc35cb4]
  - @advance-labs/types@0.2.0

## 0.1.0

Initial release.
