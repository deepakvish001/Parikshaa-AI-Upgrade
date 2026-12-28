The library has three finished pages, but no road between them. The words are there; make them links.

A link is the tag `<a>`. Its attribute `href` holds the address, the words between the tags are what people click:

```html
<a href="menu.html">See the menu</a>
```

The address is counted **from the page you write in**:

- a page beside it: only the file's name, `menu.html`
- a page in a folder: folder, slash, name, `sweets/laddu.html`
- from inside a folder back up: `../` means "one folder up", so `../menu.html`

The files of this library:

```text
index.html
timings.html
style.css
shelves/
  stories.html
```

**Write three links, each on the words that are already there:**

- In `index.html`, `Opening hours` goes to `timings.html`.
- In `index.html`, `Story books` goes to `stories.html` in the folder `shelves`.
- In `shelves/stories.html`, `Back to the front desk` goes up to `index.html`.

Write the names exactly as above, in small letters: for many servers `Stories.html` is another file. Leave all the other words as they are. `timings.html` is ready; its link shows you a page beside another.

Example: a visitor clicks `Story books`, sees four books, clicks `Back to the front desk`, and is on the first page again.
