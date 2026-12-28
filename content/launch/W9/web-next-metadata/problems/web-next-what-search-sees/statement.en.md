Search finds the camp's thank-you page, but not the camp in Alibag. Tell search engines what is there, what is private, and what should not be listed. The site's address is in `SITE`, in `lib/camps.ts`.

1. **`app/sitemap.ts`** answers at `/sitemap.xml`. It lists the home page and one page for each camp that is `open`, such as `https://raktdaan.example/camps/nashik`. Each is a whole address. A camp also has `lastModified`, its day in `changed`. Nothing else is in the list.
2. **`app/robots.ts`** answers at `/robots.txt`. It holds for every user agent, forbids `/desk/` and nothing else, and names the whole address of the sitemap.
3. **`app/thanks/page.tsx`** is what people see after registering. It must not be listed in search, so its metadata asks robots not to index it. No other page says that.

**Example.** `/robots.txt` has these lines among its own:

```
User-Agent: *
Disallow: /desk/
Sitemap: https://raktdaan.example/sitemap.xml
```

The camp in Satara is still being planned, and its page answers `404`. So the sitemap has three addresses, and Satara is not one of them.
