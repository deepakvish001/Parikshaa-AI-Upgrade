## The idea

Click an `<a>`, and the browser forgets the page: every component, every state, every text that was typed. Then it loads the next one and React starts again from nothing.

`<Link>` steps in before that happens. It asks only for the next page and puts it where the old one was. The layout is the same for both pages, so React leaves it alone. The notes box lives in the layout, and its `useState` keeps the text.

So the box was never broken. The links were.

## Step by step

**1. The menu.** Import `Link` and write it in place of `a`. The `href` does not change.

```tsx
import Link from "next/link";

<Link href="/halls">Halls</Link>
```

On the page this is still a real `<a href="/halls">`. People can open it in a new tab, and it works before any script has loaded.

**2. The halls page.** The link to the silk hall leads to a page of this site as well, so it gets the same change.

**3. The price list.** `/price-list.txt` is a file from the folder `public`. There is no page to put into the layout, so a plain `<a>` is right. The same holds for links to other websites.

There is one more gain: Next.js starts loading the page behind a `<Link>` as soon as the link is on the screen. The click then feels instant. This happens in the built site, not while you develop.

## Common mistakes

- **Only the menu changed.** One `<a>` left inside a page is enough to lose the notes. Search the whole project for `<a href="/`.
- **Buttons with `router.push`.** The notes stay, but a button cannot be opened in a new tab, and a screen reader does not call it a link. To go somewhere, use a link.
- **`href="timings"` without the slash.** This is counted from the address you are on. From `/halls/silk` it leads to `/halls/timings`, which does not exist. Begin with `/`.
- **`<Link><a>Halls</a></Link>`.** Old lessons show this. Today `Link` makes the `<a>` itself, so you get a link inside a link and an error in the browser.

[[code-tabs]]
