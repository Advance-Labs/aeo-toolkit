# Astro 5

**Sitemap:** use Astro's official sitemap integration. The steps are in the
[Astro sitemap guide](https://docs.astro.build/en/guides/integrations-guide/sitemap/). In the Astro config:

- Set `site` to the production URL. The integration needs it to build.
- List the sitemap integration under `integrations`.
- Give it a `filter` that leaves out pages you do not want indexed, such as `/thank-you/`.
- Set `lastmod` only if you have a real date for each page. One build-time value for every page is
  the antipattern the audit flags. The guide covers `serialize()` for per-page dates.

It writes `sitemap-index.xml` and `sitemap-0.xml`. Reference `sitemap-index.xml` in robots.txt.

**Canonical:** in your layout, `<link rel="canonical" href={new URL(Astro.url.pathname, Astro.site)} />`.
Use `Astro.site`, not `Astro.url.origin`, so preview hosts never leak into production canonicals.

**Redirects:** static redirects in config; they output meta-refresh HTML pages on static
builds, which is weaker than a server 301. On a host with its own redirect file (`_redirects`,
the Vercel project config), prefer the host-level 301.

```js
redirects: { '/old-page': '/new-page' }
```

**noindex:** `<meta name="robots" content="noindex" />` in the layout, passed in by a prop.
**hreflang:** `<link rel="alternate" hreflang="en-CA" href="..." />` per language, reciprocal.
