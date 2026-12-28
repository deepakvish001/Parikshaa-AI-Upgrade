The blood donation camp has a small site of three pages. In the browser all three tabs show only the address, and a search engine has no text to show under the link. Give the pages their names.

Export a constant `metadata` with a `title` and, where the table has one, a `description`:

| File | `title` | `description` |
|---|---|---|
| `app/layout.tsx` | `Raktdaan Camp, Nashik` | `Give blood on Sunday, 10 January, at the Town Hall in Nashik.` |
| `app/reach/page.tsx` | `How to reach the camp` | `Buses, parking and the way to the Town Hall.` |
| `app/after/page.tsx` | `After you give blood` | none of its own |

What the layout says holds for every page below it, until a page says something else. So:

- The home page has no `metadata`, and stays as it is. It shows the title and description of the layout.
- `/after` shows its own title with the description of the layout.

**Example.** On `/reach` the tab says `How to reach the camp`. Follow the link **Home**, and the tab says `Raktdaan Camp, Nashik`.
