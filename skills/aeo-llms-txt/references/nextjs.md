# Next.js (App Router)

Build the file from the same list of pages as the sitemap, so the two cannot drift.

1. Add a route file in the `app` folder for the path `/llms.txt`. It answers `GET` requests.
2. Read your pages from the same function `app/sitemap.ts` uses. Each page needs a title, a path and a
   one-sentence summary.
3. Write the text in the format shown in the main skill: the site name as the title, a one-line quote
   that says what the site is, then a section with one link line per page. Use full URLs.
4. Return it as plain text in UTF-8, and add the response header `X-Robots-Tag` with the value
   `noindex`.
5. Make the route static, so it is built once per deploy. If pages change between deploys, let it
   refresh on a timer instead.

A static `public/llms.txt` also works. Then set the same `X-Robots-Tag` response header for that path in
the Next.js config.

Open `/llms.txt` on the live site and check that no login page or redirect gets in the way.
