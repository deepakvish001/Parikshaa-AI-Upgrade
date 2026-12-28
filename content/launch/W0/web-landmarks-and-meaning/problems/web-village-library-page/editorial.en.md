## The idea

A `<div>` is a box without a meaning. You see a green strip on top and know that it is the header; a screen reader sees only `<div>`. HTML has elements that look exactly like a `<div>` but carry a name for the part. Browsers tell these names to a screen reader, and its user can jump from part to part. Such a part is called a **landmark**.

## Step by step

**1. Ask what each box is for.** Who we are: `<header>`. Where you can go: `<nav>`. What only this page is about: `<main>`. A side matter: `<aside>`. The closing line: `<footer>`.

**2. Change the name in both tags and keep the class.**

```html
<nav class="links">
  <ul>…</ul>
</nav>
```

The style sheet asks for `.links`, not for `div`, so nothing changes for the eye.

**3. Leave the wrapper alone.** The box `wrap` exists for one reason: to put two parts side by side. A box for the layout is just what `<div>` is made for.

**4. Give the page its heading.** The big line was a paragraph with large letters. As an `<h1>` it is the page's title for everyone. The library's name is the same on every page, so it is not the topic of this one.

## Common mistakes

- **The wrapper as `<main>`.** Then the opening hours belong to the main part too, and "jump to main" no longer means "jump to the books".
- **A lost class.** `<aside>` alone is right for a screen reader, but the yellow box is gone.
- **An old end tag.** `<nav class="links">…</div>` shows no error. The browser ignores the wrong `</div>`, the `<nav>` stays open, and the rest of the page falls inside it.
- **The `<h1>` on the library's name.** Every page would then have the same title.

## The whole solution

[[code-tabs]]
