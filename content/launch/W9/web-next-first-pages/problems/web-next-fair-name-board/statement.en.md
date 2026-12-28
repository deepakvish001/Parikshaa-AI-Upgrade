The site of the Nagpur Handloom Fair has three pages: `/`, `/timings` and `/reach-us`. All three look bare: no name of the fair, no menu, no colours.

In Next.js, `app/layout.tsx` is the **root layout**. It stands around every page of the site. It gives the `<html>` and the `<body>`, and Next.js puts the page of the moment where it says `{children}`. CSS for the whole site comes in here too: `import "./globals.css"` at the top of the file is all it takes.

**Finish `app/layout.tsx`.** The pages are ready, do not change them. Every page must have:

- `lang="en"` on `<html>`, because the site is in English
- the styles of `app/globals.css`, so the background turns cream
- at the top a `<header>` with the text `Nagpur Handloom Fair` and a `<nav>` with three links: `Home` to `/`, `Timings` to `/timings`, `Reach us` to `/reach-us`. A plain `<a>` will do.
- then the page itself. Each page already brings its own `<main>`, so there must be only one on the screen.
- at the bottom a `<footer>` with `Reshimbagh Ground, Nagpur 440009`

**Example.** Someone who opens `/timings` sees the name and the menu, then the heading `Timings` with the three days, then the address of the ground.

The CSS has classes for these parts: `site-header`, `site-name`, `site-nav`, `site-footer`. You may use them.
