On the dance class page, the link `See the fees` opens nothing. It has `href="fees.html"`, the name of a file, and there is no such file yet.

**1. Make the file `fees.html`.** In the file list press **New file** (the plus sign), type the name and press **Add**. It must match the link letter by letter: small letters, no spaces, `.html` at the end.

**Write a whole page in it**, with the frame you know: doctype, `<html lang="en">`, and a `<head>` with charset, viewport, title and the link to `style.css`.

- The `<title>` is `Fees - Ghungroo Dance Class`.
- The `<h1>` is `Fees`.
- Then two `<p>`: `Children: 600 rupees a month.` and `Adults: 800 rupees a month.`

**2. Add two lines to the `<head>` of `index.html`:**

- The tab's small picture, ready in `icon.svg`: a `<link>` with `rel="icon"` and `href="icon.svg"`.
- The description, the text often shown under a title in search results: a `<meta>` with `name="description"` and `content="Kathak classes for children and adults, two evenings a week."`

For a school it would be:

```html
<link rel="icon" href="school.svg">
<meta name="description" content="A small school by the river.">
```

Neither shows on the page itself, so `seen.js` draws both in the pale box at the bottom. Change nothing else in `index.html`.

At the end the box has a golden bell on the tab, and `See the fees` opens your new page.
