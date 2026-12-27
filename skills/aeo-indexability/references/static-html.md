# Plain HTML and any host

**Sitemap:** a `sitemap.xml` at the root. Generate it in the build; a hand-edited file goes
stale.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://example.com/pricing</loc><lastmod>2026-10-02</lastmod></url>
</urlset>
```

`lastmod` is the date the page's content last meaningfully changed, not today's date. Only list
canonical, indexable, 200 URLs.

**Canonical:** in every page's `<head>`: `<link rel="canonical" href="https://example.com/pricing">`.
Absolute `https://` URL. Relative values fail `tech.canonical-resolves`.

**noindex:** `<meta name="robots" content="noindex">` in the head, or the `X-Robots-Tag` header
for non-HTML files.

**Redirects (one hop, to the final URL):**

```
# Netlify / Cloudflare Pages: _redirects
/old-page  /new-page  301
```
```nginx
# nginx
location = /old-page { return 301 https://example.com/new-page; }
```
```apache
# Apache per-directory config
Redirect 301 /old-page https://example.com/new-page
```

For http to https, add a port 80 server block that returns a 301 to the same path on the https host.

**IndexNow:** put a key file at the root (`https://example.com/<key>.txt` containing the key), then
after each deploy send a GET request per changed URL to `https://api.indexnow.org/indexnow` with two
query parameters: `url` (the changed page) and `key`. Check the current format on indexnow.org before scripting a
batch POST.
