The menu of the handloom fair looks the same on every page. Visitors who come from a search engine cannot tell where they are.

The menu stands in the root layout. When someone follows a link, only the page changes and the layout stays. So the menu must notice by itself that the address is another one.

**Finish `components/site-menu.tsx`: the menu marks the place where the visitor is.** The layout and the pages are read-only.

- The link of the current place has `aria-current="page"`. No other link has `aria-current`.
- `Workshops` is marked on `/workshops` and on **every page below it**, such as `/workshops/spinning`. The same rule holds for `For schools` and `Food court`.
- `/workshops-for-schools` is a place of its own, not a page below `/workshops`: there only `For schools` is marked.
- `Home` is marked on `/` alone.
- What stands behind a `?` in the address does not matter.
- The mark moves with every step: after a click in the menu, after a link in a page, and after the browser's Back button. The site is not loaded anew.

**Example.** On `/`, `Home` is marked. A click on `Workshops` moves the mark there. A click on `Spin yarn on a charkha` opens `/workshops/spinning`, and `Workshops` stays marked.

The style is ready: a marked link turns yellow.
