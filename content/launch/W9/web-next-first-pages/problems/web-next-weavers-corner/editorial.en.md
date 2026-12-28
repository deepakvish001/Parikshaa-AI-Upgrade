## The idea

All three pages draw a field that looks the same. For React they are three different fields, each inside another page. When the page changes, the old page is removed with everything in it, and the new one brings a new, empty field.

To keep something, put it outside of what changes. You know one such place: the root layout. But there the field would show on every page of the site. We want a place that stands around these three pages and no others.

Any folder in `app` can have its own `layout.tsx`. It stands around the page of this folder and all pages in the folders below it.

```
app/layout.tsx              the whole site
  app/weavers/layout.tsx    /weavers, /weavers/dyes, /weavers/looms
    page.tsx                the page of the moment
```

The layouts lie inside each other. On the way from `/weavers` to `/weavers/dyes` both layouts are the same before and after, so both stay, and only the page changes.

## Step by step

**1. The new layout.** The menu and the field move here, and the page comes in as `children`:

```tsx
export default function WeaversLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav className="corner-nav" aria-label="Weavers' corner">…</nav>
      <QuestionBox />
      {children}
    </>
  );
}
```

There is no `<html>` and no `<body>`: only the root layout has them.

**2. The three pages.** Take the menu and the field out. What is left is a `<main>`.

At work, this is how the side menu of a settings area or a dashboard is made.

## Common mistakes

- **A copy left in one page.** That page then shows two fields, and only one of them keeps its text.
- **`template.tsx` in place of `layout.tsx`.** It stands around the same pages, but Next.js makes it anew at every step. That is useful when a field should be empty again, and wrong here.
- **Only the menu moved.** The field is still in the pages, so it is still lost.
- **A copy of the root layout.** With its own `<html>` and header, the top of the site shows twice. An inner layout holds only what it adds.

[[code-tabs]]
