import type { MetadataRoute } from 'next';
import { publicUrl } from '@/lib/seo';

/** Routes the site wants indexed, with crawl-priority hints. The landing page is the entry point; */
/** every tool page doubles as the ranking/answer page for its primary keyword. */
// Stable content-derived lastmod, NOT `new Date()` at build time — otherwise every deploy
// rewrites every <lastmod> even when the page is unchanged, training crawlers to distrust the
// signal and ignore it for re-crawl prioritization. Bump this when tool pages get a substantive
// content update.
// 2026-07-31: bumped for the move onto advancelabs.dev/tools/* — the canonical URLs below all
// changed, which is exactly the substantive change a re-crawl should be prompted for.
const LAST_CONTENT_UPDATE = '2026-07-31';
// 2026-09-11: /about, /mcp and /pricing moved to advancelabs.dev/tools/*, a canonical change of
// the same kind. /mcp and /pricing were missing from this sitemap entirely until now.
const MIRRORED_PAGES_MOVED = '2026-09-11';

/** Routes the site wants indexed, with crawl-priority hints. The landing page is the entry point; */
/** every tool page doubles as the ranking/answer page for its primary keyword. */
const ROUTES: ReadonlyArray<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
  lastModified?: string;
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/tools/audit', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/tools/eeat', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/tools/llms-txt', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/tools/chat', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/tools/graph', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/mcp', changeFrequency: 'monthly', priority: 0.8, lastModified: MIRRORED_PAGES_MOVED },
  { path: '/about', changeFrequency: 'monthly', priority: 0.7, lastModified: MIRRORED_PAGES_MOVED },
  { path: '/pricing', changeFrequency: 'monthly', priority: 0.6, lastModified: MIRRORED_PAGES_MOVED },
];

/**
 * Emits the CANONICAL (advancelabs.dev) URL for every consolidated route, so this sitemap
 * never advertises a URL that its own page then canonicals away — a self-contradiction that
 * wastes crawl budget and slows consolidation. Every route here is now mirrored on the
 * marketing domain; `publicUrl` would leave a subdomain-only surface on this origin.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: publicUrl(route.path),
    lastModified: route.lastModified ?? LAST_CONTENT_UPDATE,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
