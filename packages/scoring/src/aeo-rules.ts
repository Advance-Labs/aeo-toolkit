/**
 * `aeoRules` — answer-engine-optimization heuristics.
 *
 * These rules measure how readily an LLM-backed answer engine (ChatGPT,
 * Claude, Perplexity, Google AI Overviews) can find, extract, and cite the
 * page's content: question-shaped headings, FAQ/QA schema, author/article
 * markup, organization identity, AI-bot crawl permission, and extractable
 * structure (lists, decent word count). All accessors are defensive.
 */
import { isOrganizationType } from '@advance-labs/types';
import type { Rule, ScoringContext } from '@advance-labs/types';
import {
  isSingleRootPage,
  KEY_AI_BOTS,
  SEARCH_AI_BOTS,
  firstStructured,
  meanOverPages,
  normalizeUrl,
} from './context-utils.js';

const ANSWERABLE_MIN_WORDS = 300;

/**
 * Share of pages that must carry a signal for a site-wide rule to pass. One question heading or
 * one breadcrumb trail on a 50-page crawl is not a site that uses the pattern.
 */
const QUESTION_HEADING_MIN_SHARE = 0.25;
const BREADCRUMB_MIN_SHARE = 0.5;

/** A post under a blog-like section (`/blog/<slug>`), not the section index itself. */
// ponytail: path heuristic; read the page's <article> element if the parser starts exposing it.
const ARTICLE_PATH = /\/(?:blog|blogs|posts?|articles?|news|guides?|insights)\/[^/?#]+/i;
const isArticlePath = (url: string): boolean => {
  try {
    return ARTICLE_PATH.test(new URL(url).pathname);
  } catch {
    return false;
  }
};

/**
 * Pages that are articles: Article markup, `og:type` article, or a post URL (`/blog/<slug>`). The
 * last two say the page is an article, so it should carry the markup. Structured-data reports
 * align with pages by index in every pipeline; when they do not, only the markup counts and no
 * URL is known.
 */
function articlePages(ctx: ScoringContext): Array<{ url?: ScoringContext['pages'][number]['url']; sd: ScoringContext['structuredData'][number] }> {
  const aligned = ctx.structuredData.length === ctx.pages.length && ctx.pages.length > 0;
  if (!aligned) return ctx.structuredData.filter((r) => r.hasArticle).map((sd) => ({ sd }));
  return ctx.pages
    .map((p, i) => ({ url: p.url, og: p.openGraph?.type, sd: ctx.structuredData[i]! }))
    .filter((a) => a.sd.hasArticle || a.og?.toLowerCase() === 'article' || isArticlePath(a.url))
    .map(({ url, sd }) => ({ url, sd }));
}

/** Whether a URL is a site root (`/`), which has no breadcrumb trail of its own. */
function isRootUrl(url: string): boolean {
  try {
    const path = new URL(url).pathname;
    return path === '/' || path === '';
  } catch {
    return false;
  }
}

/**
 * Schema types whose date properties describe the PRIMARY content of a page.
 * An Event's startDate or a Review's datePublished says nothing about whether
 * the page's own copy is maintained, so those types are deliberately excluded.
 */
const DATEABLE_TYPES = new Set(['Article', 'NewsArticle', 'BlogPosting', 'TechArticle', 'WebPage']);

/**
 * Below this visible word count, an empty app shell is treated as client-side rendering
 * rather than a genuinely short page. Set low on purpose: the shell signal is already
 * specific, so this only guards against flagging a server-rendered page that happens to
 * contain an element named `#app`.
 */
const CLIENT_RENDER_MAX_WORDS = 100;

/** Host without a leading `www.`, or undefined when the value will not parse as a URL. */
function hostOf(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    return new URL(value).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return undefined;
  }
}

/**
 * Whether a schema node's identifier points at the site being audited, rather than at some
 * third party the site is describing.
 *
 * Subdomains count as the same site: `aeo.example.com` and `example.com` publishing
 * contradictory Organization nodes is exactly the entity split worth flagging, whereas
 * `someclient.com` on a case-study page is correct markup and must not be flagged.
 *
 * A node with no usable identifier is treated as first-party — it carries no evidence of being
 * about anyone else, and an unidentified Organization on your own site is most likely yours.
 */
function describesSameSite(rootUrl: string, identifier: string | undefined): boolean {
  const root = hostOf(rootUrl);
  const target = hostOf(identifier);
  if (root === undefined) return true; // cannot tell; do not silently drop nodes
  if (target === undefined) return true;
  return target === root || target.endsWith(`.${root}`) || root.endsWith(`.${target}`);
}

/** Aggregate booleans across all structured-data reports with OR semantics. */
function anyStructured(
  ctx: ScoringContext,
  select: (r: ScoringContext['structuredData'][number]) => boolean,
): boolean {
  return ctx.structuredData.some(select);
}

export const aeoRules: Rule[] = [
  {
    id: 'aeo.faq-qa-schema',
    category: 'aeo',
    severity: 'high',
    weight: 8,
    title: 'FAQ or QA schema is present',
    description: 'FAQPage/QAPage markup feeds answer engines ready-made Q&A pairs.',
    recommendation: 'Mark up your FAQ section with FAQPage JSON-LD.',
    docsUrl: 'https://schema.org/FAQPage',
    evaluate: (ctx) => {
      const fromSchema = anyStructured(ctx, (r) => r.hasFaqOrQa);
      const fromHtml = ctx.pages.some((p) => p.content.hasFaq);
      return fromSchema || fromHtml
        ? { passed: true }
        : { passed: false, detail: 'No FAQ/QA content or schema detected.' };
    },
  },
  {
    id: 'aeo.content-server-rendered',
    category: 'aeo',
    severity: 'high',
    weight: 9,
    title: 'Content is in the HTML without running JavaScript',
    description:
      'Answer engines and most AI crawlers read the HTML they are served and do not execute ' +
      'JavaScript. Content that only appears after hydration is invisible to them.',
    recommendation:
      'Server-render or pre-render the page so its content is in the initial HTML response.',
    docsUrl: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics',
    evaluate: (ctx) => {
      // An empty app shell is the specific fingerprint. Low word count ALONE is thin
      // content, which `tech.content-not-thin` already reports and which needs the
      // opposite fix ("write more" vs "render it server-side"). Requiring both signals
      // is what keeps the two diagnoses apart.
      const shellPages = ctx.pages.filter(
        (p) => p.content.hasEmptyAppShell && p.content.wordCount < CLIENT_RENDER_MAX_WORDS,
      );
      if (shellPages.length === 0) return { passed: true };

      const first = shellPages[0];
      const where =
        shellPages.length === 1
          ? `${first?.url ?? 'a page'} serves`
          : `${shellPages.length} pages serve`;
      return {
        passed: false,
        detail:
          `${where} an empty app shell: the markup contains a mount point with no text, ` +
          'so a crawler that does not run JavaScript sees no content. This is not thin ' +
          'content, and writing more will not fix it.',
      };
    },
  },
  {
    id: 'aeo.question-headings',
    category: 'aeo',
    severity: 'high',
    weight: 7,
    title: 'Content uses question-shaped headings',
    description: 'Headings phrased as questions match how users query AI assistants.',
    recommendation: 'Add headings like "How does X work?" above their answers.',
    evaluate: (ctx) => {
      const withQuestions = ctx.pages.filter((p) => p.content.questionHeadingCount > 0).length;
      if (withQuestions === 0) return { passed: false, detail: 'No question-phrased headings found.' };
      const needed = Math.max(1, Math.ceil(ctx.pages.length * QUESTION_HEADING_MIN_SHARE));
      return withQuestions >= needed
        ? { passed: true }
        : {
            passed: false,
            detail: `Question headings on ${withQuestions} of ${ctx.pages.length} pages; aim for at least ${needed}.`,
          };
    },
  },
  {
    id: 'aeo.answerable-content',
    category: 'aeo',
    severity: 'medium',
    weight: 6,
    title: 'Content is answerable (sufficient depth + lists)',
    description: 'Engines prefer pages with enough text and scannable lists to quote.',
    recommendation: `Aim for ${ANSWERABLE_MIN_WORDS}+ words and use lists for key facts.`,
    evaluate: (ctx) => {
      const meanWords = meanOverPages(ctx, (p) => p.content.wordCount, 0);
      const totalLists = ctx.pages.reduce((acc, p) => acc + p.content.listCount, 0);
      const passed = meanWords >= ANSWERABLE_MIN_WORDS && totalLists > 0;
      return passed
        ? { passed: true }
        : {
            passed: false,
            detail: `Mean words ${Math.round(meanWords)}, lists ${totalLists}.`,
          };
    },
  },
  {
    id: 'aeo.article-author-schema',
    category: 'aeo',
    severity: 'medium',
    weight: 5,
    // A homepage is not an article. Marking one up as `Article` to satisfy this rule would
    // be actively misleading markup, so the rule does not apply there. See ADV-175.
    // Nor does it apply when the crawled sample holds no article: a 10-page sample of a site
    // whose posts are marked up correctly, or a site with no posts at all, used to fail it with
    // no page to point at (2026-12-19, advancelabs.dev).
    appliesTo: (ctx) => !isSingleRootPage(ctx) && articlePages(ctx).length > 0,
    title: 'Article and author schema are present',
    description: 'Article + Person markup attributes content for E-E-A-T and citation.',
    recommendation: 'Add Article JSON-LD with an author of type Person.',
    docsUrl: 'https://schema.org/Article',
    evaluate: (ctx) => {
      // Per page, not site-wide: an Article on one page and a Person on another (the founder on
      // /about, say) used to pass while no article named an author.
      // ponytail: "a Person on the same page" stands in for "the Article's author is a Person";
      // read item.properties.author if an unrelated Person on article pages starts passing it.
      const articles = articlePages(ctx);
      const failing = articles.filter((a) => !(a.sd.hasArticle && a.sd.hasPerson));
      if (failing.length === 0) return { passed: true };
      return {
        passed: false,
        detail: `${failing.length} of ${articles.length} article pages lack Article markup with a Person author.`,
        ...(failing.some((a) => a.url) ? { affectedUrls: failing.flatMap((a) => (a.url ? [a.url] : [])) } : {}),
      };
    },
  },
  {
    id: 'aeo.organization-schema',
    category: 'aeo',
    severity: 'medium',
    weight: 5,
    title: 'Organization schema is present',
    description: 'Organization markup builds entity identity that engines trust.',
    recommendation: 'Add Organization JSON-LD with name, url, and logo.',
    docsUrl: 'https://schema.org/Organization',
    evaluate: (ctx) => {
      const sd = firstStructured(ctx);
      const present =
        anyStructured(ctx, (r) => r.hasOrganization) || (sd?.hasOrganization ?? false);
      return present ? { passed: true } : { passed: false, detail: 'No Organization schema.' };
    },
  },
  {
    // Added 2026-08-01. advancelabs.dev and aeo.advancelabs.dev each published an Organization
    // for the same company under a DIFFERENT @id, which `aeo.organization-schema` passes without
    // complaint because both are present and well-formed. To an answer engine that is two
    // unrelated companies that happen to share a name, so neither accumulates the other's
    // corroboration — the precise signal this whole rule family exists to build.
    id: 'aeo.entity-identity-consistent',
    category: 'aeo',
    severity: 'high',
    weight: 6,
    title: 'Organization identity is consistent across pages',
    description:
      'Every page should describe the same entity. Conflicting @id or url values on Organization nodes split one company into several the engine cannot merge.',
    recommendation:
      'Give Organization one stable @id (e.g. https://example.com/#organization) and one url, and reuse them verbatim on every page and property.',
    docsUrl: 'https://schema.org/Organization',
    evaluate: (ctx) => {
      const ids = new Set<string>();
      const urls = new Set<string>();
      let orgCount = 0;

      for (const report of ctx.structuredData) {
        for (const item of report.items) {
          // `type` may join several (`Organization,Corporation`) and may be any subtype.
          const types = item.type.split(',').map((t) => t.trim().split(/[/#:]/).pop() ?? '');
          if (!types.some(isOrganizationType)) continue;
          const id = typeof item.properties['@id'] === 'string' ? item.properties['@id'] : undefined;
          const url = typeof item.properties['url'] === 'string' ? item.properties['url'] : undefined;

          // Only compare Organization nodes that describe THIS site. A case study, client list,
          // or partner page legitimately marks up other companies, and treating those as
          // contradictions would fail every agency site that shows its work — advancelabs.dev
          // included, which is how this was caught.
          if (!describesSameSite(ctx.crawl.rootUrl, id ?? url)) continue;

          orgCount += 1;
          // keepFragment: an @id IS its fragment. `/#organization` and `/#org` are distinct
          // nodes, and collapsing them would hide the most common form of this defect.
          if (id?.trim()) ids.add(normalizeUrl(id, { keepFragment: true }));
          if (url?.trim()) urls.add(normalizeUrl(url));
        }
      }

      // Presence is aeo.organization-schema's job. With none, or only one, there is no conflict
      // to find, and a missing @id is a weaker (separate) concern than a contradictory one.
      if (orgCount < 2)
        return { passed: true, detail: 'Fewer than two first-party Organization nodes to compare.' };

      const conflicts: string[] = [];
      if (ids.size > 1) conflicts.push(`${ids.size} different @id values`);
      if (urls.size > 1) conflicts.push(`${urls.size} different url values`);
      if (conflicts.length === 0) return { passed: true };

      return {
        passed: false,
        detail: `Organization nodes disagree: ${conflicts.join(' and ')}.`,
      };
    },
  },
  {
    id: 'aeo.ai-bots-allowed',
    category: 'aeo',
    severity: 'critical',
    weight: 9,
    title: 'AI crawlers are not blocked',
    description: 'Blocking GPTBot/ClaudeBot/PerplexityBot removes you from AI answers.',
    recommendation: 'Allow key AI user-agents in robots.txt unless you must opt out.',
    evaluate: (ctx) => {
      // Only the search and user-fetch bots decide whether an assistant can cite the site.
      // Blocking training bots (GPTBot, ClaudeBot, Google-Extended) is a legitimate opt-out that
      // leaves citations intact, so it is reported but does not fail the rule.
      const blockedBots = ctx.crawl.robots.aiBotDirectives.filter((d) => !d.allowed).map((d) => d.bot);
      const blocked = blockedBots.filter((b) => (SEARCH_AI_BOTS as readonly string[]).includes(b));
      if (blocked.length > 0) return { passed: false, detail: `Blocked: ${blocked.join(', ')}.` };
      const training = blockedBots.filter((b) => (KEY_AI_BOTS as readonly string[]).includes(b));
      return training.length > 0
        ? { passed: true, detail: `Training opt-out only (${training.join(', ')}); search bots allowed.` }
        : { passed: true };
    },
  },
  {
    id: 'aeo.llms-txt-present',
    category: 'aeo',
    severity: 'medium',
    weight: 5,
    title: 'llms.txt is present for answer engines',
    description: 'llms.txt is the emerging standard manifest for LLM-friendly content.',
    recommendation: 'Generate and publish an llms.txt at your site root.',
    docsUrl: 'https://llmstxt.org/',
    evaluate: (ctx) => ({ passed: ctx.crawl.filePresence.llmsTxt }),
  },
  {
    id: 'aeo.speakable-structured-answers',
    category: 'aeo',
    severity: 'low',
    weight: 3,
    title: 'Content has structured, extractable answers',
    description: 'Speakable markup or HowTo/QA structure yields voice/AI-ready answers.',
    recommendation: 'Add Speakable or HowTo schema to highlight answer passages.',
    evaluate: (ctx) => {
      const sd = firstStructured(ctx);
      const speakable = ctx.structuredData.some((r) =>
        r.aeoTypesPresent.some((t) => t === 'Speakable' || t === 'HowTo' || t === 'QAPage'),
      );
      const howTo = ctx.pages.some((p) => p.content.hasHowTo);
      return speakable || howTo || (sd?.hasFaqOrQa ?? false)
        ? { passed: true }
        : { passed: false, detail: 'No speakable / HowTo / QA structure.' };
    },
  },
  {
    id: 'aeo.breadcrumbs',
    category: 'aeo',
    severity: 'low',
    weight: 3,
    // A homepage is the ROOT of the breadcrumb trail; a one-item trail pointing at itself is
    // noise, and Google does not expect breadcrumbs there. See ADV-175.
    appliesTo: (ctx) => !isSingleRootPage(ctx),
    title: 'Breadcrumb structured data is present',
    description: 'BreadcrumbList markup clarifies site structure for engines.',
    recommendation: 'Add BreadcrumbList JSON-LD reflecting your navigation path.',
    docsUrl: 'https://schema.org/BreadcrumbList',
    evaluate: (ctx) => {
      // Share of non-root pages, so one trail on a 50-page crawl no longer passes. Reports align
      // with pages by index in every pipeline; without that, fall back to presence anywhere.
      const aligned = ctx.structuredData.length === ctx.pages.length && ctx.pages.length > 0;
      if (!aligned)
        return anyStructured(ctx, (r) => r.hasBreadcrumb)
          ? { passed: true }
          : { passed: false, detail: 'No breadcrumb schema.' };
      const deep = ctx.pages.map((p, i) => ({ p, sd: ctx.structuredData[i]! })).filter(({ p }) => !isRootUrl(p.url));
      const pool = deep.length > 0 ? deep : ctx.pages.map((p, i) => ({ p, sd: ctx.structuredData[i]! }));
      const withTrail = pool.filter(({ sd }) => sd.hasBreadcrumb).length;
      if (withTrail === 0) return { passed: false, detail: 'No breadcrumb schema.' };
      return withTrail / pool.length >= BREADCRUMB_MIN_SHARE
        ? { passed: true }
        : {
            passed: false,
            detail: `Breadcrumbs on ${withTrail} of ${pool.length} non-root pages.`,
          };
    },
  },
  {
    id: 'aeo.content-extractability',
    category: 'aeo',
    severity: 'medium',
    weight: 5,
    title: 'Content is extractable (paragraphs + lists/tables)',
    description: 'Engines extract best from well-formed paragraphs, lists, and tables.',
    recommendation: 'Structure content into clear paragraphs, lists, and tables.',
    evaluate: (ctx) => {
      const meanParagraphs = meanOverPages(ctx, (p) => p.content.paragraphCount, 0);
      const structureCount = ctx.pages.reduce(
        (acc, p) => acc + p.content.listCount + p.content.tableCount,
        0,
      );
      return meanParagraphs >= 3 && structureCount > 0
        ? { passed: true }
        : {
            passed: false,
            detail: `Mean paragraphs ${Math.round(meanParagraphs)}, lists+tables ${structureCount}.`,
          };
    },
  },
  {
    // Added for #11. Checks that a date EXISTS and PARSES, deliberately not how recent
    // it is — a 2019 date on a reference page is correct, and penalizing it would flag
    // good content. The two failure details are different fixes for the site owner:
    // "no date" means add the property, "unparseable" means fix its format.
    id: 'aeo.content-freshness',
    category: 'aeo',
    severity: 'medium',
    weight: 5,
    title: 'Content declares a modification date',
    description: 'A parseable dateModified gives engines a reason to cite the page over undated competitors.',
    recommendation: 'Add dateModified (or datePublished) in ISO 8601 to your Article/WebPage JSON-LD.',
    docsUrl: 'https://schema.org/dateModified',
    evaluate: (ctx) => {
      const values: unknown[] = [];
      for (const report of ctx.structuredData) {
        for (const item of report.items) {
          if (!DATEABLE_TYPES.has(item.type)) continue;
          const value = item.properties['dateModified'] ?? item.properties['datePublished'];
          if (value !== undefined && value !== null) values.push(value);
        }
      }

      if (values.length === 0) {
        return {
          passed: false,
          detail: 'No dateModified or datePublished found on Article/WebPage structured data.',
        };
      }
      const anyParseable = values.some(
        (value) => typeof value === 'string' && !Number.isNaN(Date.parse(value)),
      );
      if (anyParseable) return { passed: true };
      return {
        passed: false,
        detail: `Date present but unparseable: "${String(values[0])}". Use ISO 8601 (e.g. "2026-05-01").`,
      };
    },
  },
];
