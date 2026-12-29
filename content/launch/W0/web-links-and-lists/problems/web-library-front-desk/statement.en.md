**Write three links** so that the library's three pages connect. The words are already there.

A link is the tag `<a>`. Its `href` holds the address:

```html
<a href="menu.html">See the menu</a>
```

The address is counted **from the page you write in**:

- a page beside it: only the file's name, `menu.html`
- a page in a folder: `sweets/laddu.html`
- from inside a folder back up: `../` means "one folder up", so `../menu.html`

The files:

```text
index.html
timings.html
style.css
shelves/
  stories.html
```

The three links:

- In `index.html`, `Opening hours` goes to `timings.html`.
- In `index.html`, `Story books` goes to `stories.html` in the folder `shelves`.
- In `shelves/stories.html`, `Back to the front desk` goes up to `index.html`.

Write the names exactly, in small letters: for many servers `Stories.html` is another file. Leave all other words. `timings.html` is ready.

Example: a visitor clicks `Story books`, sees four books, clicks `Back to the front desk`, and is on the first page again.
