## Two readers

A page has two kinds of readers. A person reads the words. A program reads the **status**: a search engine, a link checker, the club's app. "Sorry!" with a 200 tells the program that this is a fine page, please keep it. That is why it has to be a real 404.

## Stopping the page

```tsx
const trek = await trekCalled(slug);
if (trek === null) notFound();
```

`notFound()` never comes back. It throws, Next.js catches it, answers 404, and draws the nearest `not-found.tsx` in place of the page. TypeScript knows this: after the line, `trek` can no longer be `null`.

The search for the file goes upwards from the folder of the page. For a trek it finds the one in `[slug]`. An address that matches no page at all has no folder, so it gets the one at the root of `app`. That is why a site often has two, with different words and different ways out.

Both are drawn inside the layouts above them, so the green bar stays.

## Missing is not the same as called off

The trek to Barfila Lake exists. It has a name, and there is news about it. A 404 would throw that news away. Keep 404 for "there is no such thing" and draw everything else as a page, also when the news is bad.

## A trap with loading.tsx

The status is the first thing that an answer sends. If there is a `loading.tsx` beside the page and the trek takes its time, the grey picture goes out first, with a 200, and `notFound()` comes too late to change it. The visitor sees the right words, and Next.js adds a mark that tells search engines not to keep the page. But whoever looks at the status sees 200. Where the status matters, look first and show no fallback before.

## Common mistakes

- **Sending people to the list instead.** It looks friendly, but the dead address then seems to be a living one that has moved.
- **Putting `notFound()` into a `try`.** It works by throwing, so the `catch` would swallow it.

[[code-tabs]]
