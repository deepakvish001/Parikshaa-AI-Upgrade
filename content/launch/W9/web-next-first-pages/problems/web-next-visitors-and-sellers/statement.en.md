The handloom fair has two kinds of guests on one site. Visitors look at `/` and `/stalls`. Sellers need `/booking` and `/rules`, and they do not want the visitors' menu there.

The visitors' side is finished: read the folder `app/(visitors)` as your example. The pages for sellers lie in `app/(sellers)`, but they have no menu yet, and the rules look plain.

**1. Give the sellers' pages their own menu.** `/booking` and `/rules` show a `<nav>` with `aria-label="For sellers"` and three links: `Book a stall` to `/booking`, `Rules` to `/rules`, `Visitors' side` to `/`. Walking between them must not load the site anew. Write the menu once, in a new file. No page shows links from the other side's menu, except for the one link across.

**2. Finish the rule card**, in `rule-card.tsx` and `rule-card.module.css` next to the page of the rules. Each card stays an `<article>` and gets

- the background `rgb(226, 240, 233)`
- a left border, `6px solid rgb(31, 107, 84)`

Cards on other pages keep their own colours, also when someone comes to them from `/rules` by a link. `/rules/rule-card` is no page.

**Example.** On `/rules` the menu "For sellers" stands above three green cards. A click on `Visitors' side` shows the home page with the menu "For visitors" and its white card "Today at the fair".

`app/globals.css` has a class `side-nav` for the menu. You may use it.
