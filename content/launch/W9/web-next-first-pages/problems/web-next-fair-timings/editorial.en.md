## The idea

With React alone, you need something that looks at the address and picks a component. Next.js does this from your **folders**. You never write a table of addresses: the place of the file is the address.

| File | Address |
|---|---|
| `app/page.tsx` | `/` |
| `app/timings/page.tsx` | `/timings` |
| `app/halls/silk/page.tsx` | `/halls/silk` |

Only the name `page.tsx` opens a page. A folder without it is just a step on the way. So `/halls` answers "not found", while `/halls/silk` works.

## Step by step

**1. The timings.** The file is there, so it is plain React: a heading and a list.

**2. The silk hall.** Two parts in the address mean two folders, one inside the other: `halls`, then `silk`. The page goes into the inner one.

```tsx
export default function SilkHallPage() {
  return (
    <main>
      <h1>Silk hall</h1>
      <p>Banarasi, Kanchipuram and Chanderi sarees at 14 stalls.</p>
    </main>
  );
}
```

The name of the function is yours. Next.js takes whatever the file exports as its **default**, and puts it on the page.

You did not write the menu here, and yet it shows. It comes from `app/layout.tsx`, which stands around every page. That file is the next problem.

## Common mistakes

- **`app/halls/silk.tsx`.** A file with any other name than `page.tsx` makes no address. This is useful later: other components can lie beside a page.
- **`app/silk/page.tsx`.** This is a page at `/silk`. The folder `halls` is missing from the address.
- **`export function` without `default`.** The site does not build, because Next.js finds no component in the page.
- **An extra `app/halls/page.tsx`.** The outer folder needs no page of its own. With one, `/halls` opens too.

[[code-tabs]]
