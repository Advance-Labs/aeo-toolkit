# WordPress 6.x

WordPress serves a **virtual** `/robots.txt` unless a physical `robots.txt` exists in the web
root. A physical file wins and ignores everything below.

Add rules through the `robots_txt` filter, in a small must-use plugin or the child theme. The filter
passes two parameters: the current file text, and whether the site is public. Register it with
priority 20 and 2 accepted arguments. In the callback:

1. If the site is not public ("discourage search engines" is on), return the text unchanged.
2. Otherwise append these groups, one blank line between them, and return the result:

```
User-agent: OAI-SearchBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /

# Training opt-out. Remove if the owner is happy to be trained on.
User-agent: GPTBot
Disallow: /
User-agent: ClaudeBot
Disallow: /
User-agent: Google-Extended
Disallow: /
User-agent: Applebot-Extended
Disallow: /
```

- Settings, Reading, "Discourage search engines from indexing this site" makes WordPress emit
  `Disallow: /` for everyone. This is the most common reason a WordPress site is invisible.
  It is often left on after a staging copy goes live.
- Yoast, Rank Math and AIOSEO each edit robots.txt from their own screen. Look there first;
  two plugins writing it produces a file nobody chose.
- Security plugins and host firewalls (Wordfence, Sucuri, host-level bot protection) can block
  AI user agents before WordPress runs. Check their logs, not robots.txt.
- Core generates a sitemap at `/wp-sitemap.xml`; SEO plugins replace it with their own.
  Reference whichever one is live.
