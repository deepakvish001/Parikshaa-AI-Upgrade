**Make the notes stay when a visitor walks through a fair's site.** A box "My notes" stands above every page, and clicking a menu link empties it.

An ordinary `<a>` makes the browser throw the whole page away and load the next one from the start. The box is new too, so it is empty. Next.js has a link of its own for this: `import Link from "next/link"`, then `<Link href="/halls">Halls</Link>`. It changes only the page. What the layout holds stays on the screen.

**Make the notes stay when a visitor walks through the site.** The links are in two files:

- `components/fair-links.tsx`, the menu: `Home`, `Halls`, `Timings` and `Price list`
- `app/halls/page.tsx`: the link `Silk hall`

Keep the names and the addresses of all links. They stay links, not buttons, and work from every page.

`Price list` leads to `/price-list.txt`. That is a **file, not a page** of the site, so it stays an ordinary `<a>`.

**Example.** On `/`, type `Stall 12: blue ikat` into the notes and click `Halls`. The page shows the heading `Halls`, and the box still holds `Stall 12: blue ikat`. Then click `Silk hall`: the text is still there.

If someone types an address into the browser or reloads, the notes are lost. That is all right.
