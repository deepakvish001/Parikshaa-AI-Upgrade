## Three different messages

They sound alike and say different things:

- The **sitemap** says "these pages exist". It helps search to find pages that few links lead to. It forbids nothing.
- **robots.txt** says "please do not open these addresses". It is about opening, not about listing.
- **noindex** on a page says "you may read me, but do not list me".

So a page must not have the last two at once. If `/thanks` were forbidden in robots.txt, search could not open it and would never read the `noindex`. The address could still be listed, without a text, because other sites link to it.

## Files that are functions

`app/sitemap.ts` and `app/robots.ts` return objects, and Next.js writes `/sitemap.xml` and `/robots.txt`. The sitemap reads the same `listCamps()` as the pages, so a new camp appears in both. Filter by the same rule too: a link to a page that answers `404` makes a sitemap less trusted. Addresses in it are whole ones, with `https://` and the site's name.

[[code-tabs]]

## Not a lock

robots.txt is a request, and everybody can read it. It even tells a curious person that `/desk/` is there. What is private needs a sign-in; these files only keep honest search engines tidy.
