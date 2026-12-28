## Three moments

If a page does nothing that needs a visitor, Next.js draws it **once**, when the site is built, and hands out the finished HTML. That is the rule from which everything else departs.

- **Once, at build time.** The rules never change, so the page needs no line at all. The mistake was the line that was there. People call this SSG.
- **Again after a while.** `export const revalidate = 3600` keeps the page for an hour. After that the next visitor still gets the kept one at once, and a new one is drawn in the background for those who follow. This is ISR. The header `s-maxage=3600` tells every cache on the way the same.
- **For every visit.** `export const dynamic = "force-dynamic"` has the page drawn when it is asked for. This is SSR.

## Why the queue stood still

`readWaiting()` looks at the camp's register, but Next.js cannot know that this register changes. It saw a page that reads no cookie, no header and no search text, and drew it at build time with a `3` in it. `cookies()`, `headers()` and `searchParams` make a page wait for the visitor by themselves. When you use none of them and still need it fresh, you have to say so: with `force-dynamic`, or with `await connection()` from `next/server`, which says the same in one place of the code.

Many people meet this only on the real site, because `next dev` draws every page for every visit.

[[code-tabs]]

## Shorter is not live

`revalidate = 1` feels like "now". But the first visitor after a quiet hour gets the page from an hour ago, and only the next one a new one. For a number that must be right, keep nothing.

## The newer way

With `cacheComponents` these exports are gone. There a function says `"use cache"` and `cacheLife("hours")`, and what waits for a visitor stands in `<Suspense>`. The three moments stay the same. Later problems of this chapter show it.
