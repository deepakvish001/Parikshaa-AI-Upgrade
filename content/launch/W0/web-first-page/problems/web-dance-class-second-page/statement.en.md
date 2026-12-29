**Create the missing page `fees.html`, then add a favicon and a description to `index.html`.** The link `See the fees` has `href="fees.html"`, but the file does not exist.

**1. Make `fees.html`.** Press **New file** (plus sign), type the name exactly (small letters, no spaces, `.html` at the end) and press **Add**. Write a whole page: doctype, `<html lang="en">`, and a `<head>` with charset, viewport, title and the link to `style.css`.

- The `<title>` is `Fees - Ghungroo Dance Class`.
- The `<h1>` is `Fees`.
- Then two `<p>`: `Children: 600 rupees a month.` and `Adults: 800 rupees a month.`

**2. Add two lines to the `<head>` of `index.html`:**

- The tab's small picture (file `icon.svg` is ready): a `<link>` with `rel="icon"` and `href="icon.svg"`.
- The description shown in search results: a `<meta>` with `name="description"` and `content="Kathak classes for children and adults, two evenings a week."`

```html
<link rel="icon" href="school.svg">
<meta name="description" content="A small school by the river.">
```

Change nothing else in `index.html`. `seen.js` draws both in the pale box at the bottom: a golden bell on the tab, and your description.
