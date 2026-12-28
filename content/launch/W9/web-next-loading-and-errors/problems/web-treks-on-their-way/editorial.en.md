## A file that is shown by itself

Nothing imports `loading.tsx`. Next.js finds it in the folder of the page and puts it around the page, as the fallback of a `Suspense`. In short, it makes this:

```tsx
<Layout>
  <Suspense fallback={<Loading />}>
    <Page />
  </Suspense>
</Layout>
```

So the layout stays, with its links, and only the part of the page is replaced. A visitor who has changed their mind can click another link and need not wait for the end.

## Why it comes at once

A `<Link>` that is on the screen fetches the page's surroundings ahead of time: the layouts, and this fallback. At the click it is already in the browser. The office is asked only then, and its answer takes the place of the grey rows.

Whoever types the address gets the same: the server sends the fallback first and keeps the connection open until the treks are there.

## The same shape

A spinner says "wait". A **skeleton** says "wait, and this is where it will be". But it helps only when it has the size of what comes. If the grey list is lower, the line about the water bottle moves down just as somebody is about to tap on it.

So the skeleton uses the page's own classes. When the design changes the height of a row, both change together. The heading does not depend on the data, so it can stand there from the first moment.

## For those who cannot see it

Grey boxes tell nothing to a screen reader. The line `Loading treks…` does, and `role="status"` has it read aloud. The boxes themselves are hidden from it with `aria-hidden`.

## Good to know

- `loading.tsx` covers the page beside it and all pages in the folders below. A folder further down may have its own.
- It does not cover the layout of its own folder. If a layout waits for data, the visitor waits without a picture.

[[code-tabs]]
