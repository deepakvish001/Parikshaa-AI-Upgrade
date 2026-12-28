The Old Radio Museum has two pages with the same three links on top. They are loose words now, and nobody sees which page is open. Make them a real menu.

- `<nav>` tells the browser: these links are the way through this site.
- A menu is a list of links, so inside it comes a `<ul>` with one `<li>` for each `<a>`.
- `aria-current="page"` on an `<a>` says: this is the page you are on. A screen reader (a program that reads the page aloud) says it too.

The menu of a hostel, seen on its page `mess.html`:

```html
<nav>
  <ul>
    <li><a href="rooms.html">Rooms</a></li>
    <li><a href="mess.html" aria-current="page">Mess</a></li>
  </ul>
</nav>
```

**Do this in both files, `index.html` and `radios.html`:**

- Put the three links in **one** `<nav>` with a `<ul>` and three `<li>`: `Today`, `Old radios`, `Timings`, in this order. Words and `href` stay as they are.
- Give `aria-current="page"` to **one** link on each page: in `index.html` to `Today`, in `radios.html` to `Old radios`.

`Timings` is a place on the first page, not a page of its own, so it never gets the mark. Each of the three links stands only once on a page. The styles look for the attribute, so you need no class.

Example: open `Old radios`. The red needle now stands under `Old radios`, not under `Today`.
