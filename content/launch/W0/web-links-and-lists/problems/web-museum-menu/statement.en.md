**In both files, `index.html` and `radios.html`, turn the three loose links into a menu and mark the open page.**

- `<nav>` says: these links are the way through this site.
- A menu is a list of links, so inside comes a `<ul>` with one `<li>` for each `<a>`.
- `aria-current="page"` on an `<a>` says: this is the page you are on. A screen reader (a program that reads the page aloud) says it too.

For example, on a page `mess.html`:

```html
<nav>
  <ul>
    <li><a href="rooms.html">Rooms</a></li>
    <li><a href="mess.html" aria-current="page">Mess</a></li>
  </ul>
</nav>
```

In both files:

- Put the three links in **one** `<nav>` with a `<ul>` and three `<li>`: `Today`, `Old radios`, `Timings`, in this order. Words and `href` stay.
- Give `aria-current="page"` to **one** link on each page: in `index.html` to `Today`, in `radios.html` to `Old radios`.

`Timings` is a place on the first page, not a page, so it never gets the mark. Each link stands only once on a page. You need no class: the styles look for the attribute.

Example: open `Old radios`. The red needle now stands under `Old radios`, not under `Today`.
