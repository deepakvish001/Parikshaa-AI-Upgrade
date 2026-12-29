**Tell search engines what the site has, what is private and what must not be listed.** The site's address is `SITE`, in `lib/camps.ts`.

1. **`app/sitemap.ts`** answers at `/sitemap.xml`. It lists the home page and one page for each camp that is `open`, such as `https://raktdaan.example/camps/nashik`. Each is a full address. A camp also has `lastModified`, its day in `changed`. Nothing else is listed.
2. **`app/robots.ts`** answers at `/robots.txt`. It applies to every user agent, forbids `/desk/` and nothing else, and names the sitemap's full address.
3. **`app/thanks/page.tsx`** is seen after registering. It must not be listed in search, so its metadata asks robots not to index it. No other page says that.

**Example.** `/robots.txt` has these lines among its own:

```
User-Agent: *
Disallow: /desk/
Sitemap: https://raktdaan.example/sitemap.xml
```

The camp in Satara is still being planned, and its page answers `404`. So the sitemap has three addresses, without Satara.
