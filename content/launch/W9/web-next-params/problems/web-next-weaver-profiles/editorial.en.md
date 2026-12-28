## The idea

A page can be drawn at two moments: while the site is built, or when somebody asks. For a folder like `[slug]` the build does not know which names exist, so it draws nothing, and every visitor pays for a drawing. You can tell the build the names.

| Address | Drawn | Reads by visitors |
|---|---|---|
| in the guide | during the build | none |
| joined later | at the first visit, then kept | one |
| nobody's name | at the first visit | one, and the answer is 404 |

## Step by step

**1. Name the pages to make ahead.** Export this function from the page's own file. Each object holds the params of one page, and the key is the word in the brackets:

```tsx
export async function generateStaticParams() {
  const guide = await getPrintedGuide();
  return guide.map(({ slug }) => ({ slug }));
}
```

The list does not have to be complete. An address that is missing from it is drawn when the first visitor asks.

**2. Say "not found" to a name nobody has.**

```tsx
if (!weaver) notFound();
```

`notFound()` from `next/navigation` throws, so nothing after it runs, and TypeScript knows that `weaver` is there. The server answers with status 404.

**3. Give it a message of its own.** Next.js shows the nearest `not-found.tsx`, going up from the page. A file in `app/weavers` is nearer than the one in `app`, so it speaks for weavers only. It could also lie in `app/weavers/[slug]`.

At work people make the most visited pages ahead, a hundred products out of a million, and leave the rest to the first visitor. When the data changes, the kept pages must be drawn anew: that is a later chapter.

## Common mistakes

- **The guide decides who exists.** Calling `notFound()` for every name that is not in the guide saves a read, but the weavers who joined later disappear. `export const dynamicParams = false` does the same, and shows the general message too.
- **A sorry text returned from the page.** People read the right words, but the status is 200, and search engines keep the address.
- **Only `notFound()`, without a file near it.** The status is right, but the general message appears.
- **No `generateStaticParams`.** All pages look right. Only the log shows that each visit reads the register again.

[[code-tabs]]
