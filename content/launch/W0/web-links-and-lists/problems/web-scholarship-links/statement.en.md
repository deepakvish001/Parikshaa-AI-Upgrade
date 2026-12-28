The links on this scholarship page say `click here`, `read more`, `here` and `this link`. A person who cannot see the screen often lets a program read out only the links. "Here, here, read more" tells them nothing. **In `index.html`, give every link words that make sense alone.** Each `href` stays as it is.

| Step | Old words | New words of the link |
|---|---|---|
| 1 | `click here` | `See who can apply` |
| 2 | `read more` | `See all the dates` |
| 3 | `here` | `Download the list of papers` |
| 4 | `this link` | `District office website (opens in a new tab)` |

Two links need more attributes:

- **Step 3 saves a file.** The attribute `download` tells the browser to save `papers.txt`, not show it. Its value is the name of the saved file: `scholarship-papers.txt`.
- **Step 4 goes to another site.** `target="_blank"` opens the page in a new tab, so the form stays open. Add `rel="noopener"` too: the new page then cannot control the tab it came from.

On another page it looks like this:

```html
<a href="https://example.com/" target="_blank" rel="noopener">Train times (opens in a new tab)</a>
```

Steps 1 and 2 are pages of this site: no `target`, no `download`.

Example: the link of step 1 now reads `See who can apply` and still opens `rules.html`.
