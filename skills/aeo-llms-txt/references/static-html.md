# Plain HTML, WordPress and other hosts

**Plain HTML / any build tool.** Write `llms.txt` at the web root, or better, generate it in the
build step from the same page list as `sitemap.xml`. A 20-line script that walks your content
folder and writes `dist/llms.txt` is enough.

**Header.** Add `X-Robots-Tag: noindex` for `/llms.txt` at the host:

```nginx
location = /llms.txt { add_header X-Robots-Tag "noindex"; }
```

```apache
<Files "llms.txt">
  Header set X-Robots-Tag "noindex"
</Files>
```

Netlify / Cloudflare Pages: `_headers` file, see `astro.md`. Vercel: `headers` in the project config.

**WordPress.** A physical `llms.txt` in the web root is served as-is; add the header at the
server as above. To generate it dynamically, use the `template_redirect` action in a small must-use plugin:

1. Return early unless the request path is exactly `/llms.txt`.
2. Send status 200, `Content-Type: text/plain; charset=utf-8` and `X-Robots-Tag: noindex`.
3. Print the site name as an h1, the site description as a blockquote, then a `## Pages` heading.
4. Loop over `get_pages()` and print one Markdown list link per page, from its title and permalink.
5. Exit, so the theme does not render after it.

A physical file is simpler and more predictable than the dynamic route. Some SEO plugins may
generate this file themselves (not verified here); if one does, use it and add the header.
