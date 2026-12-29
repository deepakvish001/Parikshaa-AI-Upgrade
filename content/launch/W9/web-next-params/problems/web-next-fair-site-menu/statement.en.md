**Finish `components/site-menu.tsx` so that the menu marks the place where the visitor is.** The menu stands in the root layout, which stays when only the page changes, so the menu must notice the new address by itself. The layout and the pages are read-only.

- The link of the current place has `aria-current="page"`. No other link has `aria-current`.
- `Workshops` is marked on `/workshops` and on **every page below it**, such as `/workshops/spinning`. The same rule holds for `For schools` and `Food court`.
- `/workshops-for-schools` is a place of its own, not below `/workshops`: there only `For schools` is marked.
- `Home` is marked on `/` alone.
- What stands behind a `?` does not matter.
- The mark moves with every step: after a click in the menu, after a link in a page, and after the browser's Back button. The site is not loaded anew.

**Example.** On `/`, `Home` is marked. A click on `Workshops` moves the mark there. A click on `Spin yarn on a charkha` opens `/workshops/spinning`, and `Workshops` stays marked.

The style is ready: a marked link turns yellow.
