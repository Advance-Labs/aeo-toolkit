import { describe, it, expect } from 'vitest';
import { declaredIconHref, detectDeclaredFavicon, detectSiteFiles } from './site-files.js';
import { makeFetcher, makeResponse } from './test-helpers.js';
import type { Fetcher } from './fetcher.js';

describe('declaredIconHref', () => {
  const page = 'https://example.com/guides/x';

  it('finds an icon by rel token in either attribute order and resolves it', () => {
    expect(declaredIconHref('<link href="/i.png" rel="shortcut icon">', page)).toBe(
      'https://example.com/i.png',
    );
    expect(declaredIconHref("<link rel='apple-touch-icon' href='t.png'>", page)).toBe(
      'https://example.com/guides/t.png',
    );
  });

  it('ignores non-icon links and returns undefined when nothing is declared', () => {
    expect(declaredIconHref('<link rel="stylesheet" href="/a.css">', page)).toBeUndefined();
    expect(declaredIconHref('<html><head></head></html>', page)).toBeUndefined();
  });
});

describe('detectDeclaredFavicon', () => {
  const page = 'https://example.com/';
  const html = '<head><link rel="icon" href="/MoonAinBLs.png"/></head>';

  it('is true when the declared icon resolves, with no /favicon.ico involved', async () => {
    // The advancelabs.dev case: /favicon.ico 404s, but the page declares a PNG that serves.
    const { fetcher } = makeFetcher({
      'https://example.com/MoonAinBLs.png': { status: 200, headers: { 'content-type': 'image/png' } },
    });
    await expect(detectDeclaredFavicon(html, page, { fetcher })).resolves.toBe(true);
  });

  it('is false when the declared icon 404s or is really an HTML page', async () => {
    const missing = makeFetcher({});
    await expect(detectDeclaredFavicon(html, page, { fetcher: missing.fetcher })).resolves.toBe(false);
    const spa = makeFetcher({
      'https://example.com/MoonAinBLs.png': { status: 200, headers: { 'content-type': 'text/html' } },
    });
    await expect(detectDeclaredFavicon(html, page, { fetcher: spa.fetcher })).resolves.toBe(false);
  });

  it('treats an inline data: icon as present without making a request', async () => {
    const { fetcher, calls } = makeFetcher({});
    const inline = '<link rel="icon" href="data:image/svg+xml,%3Csvg%3E%3C/svg%3E">';
    await expect(detectDeclaredFavicon(inline, page, { fetcher })).resolves.toBe(true);
    expect(calls).toHaveLength(0);
  });

  it('is false, with no request, when the page declares no icon', async () => {
    const { fetcher, calls } = makeFetcher({});
    await expect(detectDeclaredFavicon('<head></head>', page, { fetcher })).resolves.toBe(false);
    expect(calls).toHaveLength(0);
  });
});

describe('detectSiteFiles', () => {
  it('reports presence per file based on HEAD 2xx responses', async () => {
    const { fetcher } = makeFetcher({
      'https://example.com/robots.txt': { status: 200 },
      'https://example.com/sitemap.xml': { status: 200 },
      'https://example.com/llms.txt': { status: 200 },
      // llms-full.txt and favicon intentionally absent → 404.
    });

    const presence = await detectSiteFiles('https://example.com/', { fetcher });

    expect(presence).toEqual({
      robotsTxt: true,
      sitemapXml: true,
      llmsTxt: true,
      llmsFullTxt: false,
      favicon: false,
    });
  });

  it('falls back to GET when the server rejects HEAD (edge case)', async () => {
    const fetcher: Fetcher = (url, init) => {
      const method = init?.method ?? 'GET';
      if (url === 'https://example.com/robots.txt') {
        // HEAD not allowed, GET ok.
        if (method === 'HEAD') return Promise.resolve(makeResponse({ status: 405 }));
        return Promise.resolve(makeResponse({ status: 200 }));
      }
      return Promise.resolve(makeResponse({ status: 404 }));
    };

    const presence = await detectSiteFiles('https://example.com/', { fetcher });
    expect(presence.robotsTxt).toBe(true);
  });

  it('reports all-absent when every probe 404s (edge case)', async () => {
    const { fetcher } = makeFetcher({});
    const presence = await detectSiteFiles('https://example.com/', { fetcher });
    expect(presence).toEqual({
      robotsTxt: false,
      sitemapXml: false,
      llmsTxt: false,
      llmsFullTxt: false,
      favicon: false,
    });
  });
});

describe('detectSiteFiles — SPA catch-all routes', () => {
  it('does NOT report a file as present when the server returns an HTML page', async () => {
    // The single-page-app failure mode: every unmatched path returns 200 with the app
    // shell. Found in the wild on a site that had no llms.txt at all, yet audited as
    // having one — a silent false pass on the exact rule the audit exists to check.
    const { fetcher } = makeFetcher({
      'https://spa.example/robots.txt': {
        status: 200,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      },
      'https://spa.example/llms.txt': {
        status: 200,
        headers: { 'content-type': 'text/html; charset=utf-8' },
      },
      'https://spa.example/sitemap.xml': {
        status: 200,
        headers: { 'content-type': 'text/html; charset=utf-8' },
      },
    });

    const presence = await detectSiteFiles('https://spa.example/', { fetcher });

    expect(presence.robotsTxt).toBe(true); // genuinely there
    expect(presence.llmsTxt).toBe(false); // the app shell, not a file
    expect(presence.sitemapXml).toBe(false);
  });

  it('treats a missing content-type as present rather than absent', async () => {
    // Some static hosts omit content-type on HEAD. Refusing those would swap this bug
    // for the opposite one, so absence of the header is not evidence of absence.
    const { fetcher } = makeFetcher({
      'https://example.com/llms.txt': { status: 200 },
    });

    const presence = await detectSiteFiles('https://example.com/', { fetcher });
    expect(presence.llmsTxt).toBe(true);
  });

  it('applies the HTML check to the GET fallback too', async () => {
    // A server that rejects HEAD and serves a catch-all on GET must not slip through.
    const fetcher: Fetcher = (url, init) => {
      const method = init?.method ?? 'GET';
      if (url === 'https://spa.example/llms.txt') {
        if (method === 'HEAD') return Promise.resolve(makeResponse({ status: 405 }));
        return Promise.resolve(
          makeResponse({ status: 200, headers: { 'content-type': 'text/html' } }),
        );
      }
      return Promise.resolve(makeResponse({ status: 404 }));
    };

    const presence = await detectSiteFiles('https://spa.example/', { fetcher });
    expect(presence.llmsTxt).toBe(false);
  });

  it('accepts the correct content-types for each file', async () => {
    const { fetcher } = makeFetcher({
      'https://example.com/robots.txt': { status: 200, headers: { 'content-type': 'text/plain' } },
      'https://example.com/sitemap.xml': {
        status: 200,
        headers: { 'content-type': 'application/xml' },
      },
      'https://example.com/llms.txt': { status: 200, headers: { 'content-type': 'text/markdown' } },
      'https://example.com/favicon.ico': {
        status: 200,
        headers: { 'content-type': 'image/x-icon' },
      },
    });

    const presence = await detectSiteFiles('https://example.com/', { fetcher });
    expect(presence).toMatchObject({
      robotsTxt: true,
      sitemapXml: true,
      llmsTxt: true,
      favicon: true,
    });
  });
});
