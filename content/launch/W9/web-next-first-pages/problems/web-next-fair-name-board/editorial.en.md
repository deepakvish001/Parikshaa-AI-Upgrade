## The idea

Without a layout you would copy the name, the menu and the footer into every page. With twenty pages, one new link means twenty edits.

The root layout is written once and stands around all pages. It is an ordinary component. Next.js calls it and hands over the page as `children`, just as React hands over whatever stands between two tags.

It is also the only place for `<html>` and `<body>`. There is no `index.html` in a Next.js project: this file takes its place.

## Step by step

**1. The CSS.** Import it once, at the top:

```tsx
import "./globals.css";
```

Nothing is taken from the file, so there is no name before the path. The rules now hold on every page. For CSS that belongs to one component there is a better way, which comes later in this chapter.

**2. The language.** `<html lang="en">`. A screen reader picks its voice by it, and the browser decides whether to offer a translation.

**3. The body.** Header, page, footer, in this order:

```tsx
<body>
  <header className="site-header">…</header>
  {children}
  <footer className="site-footer">Reshimbagh Ground, Nagpur 440009</footer>
</body>
```

The title in the browser's tab comes from `metadata`, which was already in the file. Do not write a `<head>` with a `<title>` yourself.

## Common mistakes

- **No `lang`.** Nobody sees it on the screen, so it is easily forgotten. English is then read out in the voice of another language.
- **CSS file not imported.** The class names are there, but nothing happens. A `.css` file does its work only when some file imports it.
- **Footer before `{children}`.** The page appears exactly where `{children}` stands. Everything before it comes above the page.
- **`<main>{children}</main>`.** The pages have their own `<main>`, so now there are two, one inside the other. A page should have one. Decide once whether the layout or the page brings it, and keep to it.
- **`{children}` left out.** The board shows, but every page is empty.

[[code-tabs]]
