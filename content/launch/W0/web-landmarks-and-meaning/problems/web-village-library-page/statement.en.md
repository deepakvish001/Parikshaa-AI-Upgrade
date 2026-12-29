**Change the tags in `index.html`** so that each part says what it is. Now every part is a `<div>`, so a screen reader finds no parts.

Five boxes become five elements, each used **once**:

- `<header>`: the box `band`, with the library's name and place
- `<nav>`: the box `links`, with the four links
- `<main>`: the box `desk`, with what only this page is about: the new books and how to borrow them
- `<aside>`: the box `beside`, with things next to the topic: opening hours and story hour
- `<footer>`: the box `end`, with the line about the librarian

The line "New books this week" becomes the page's only `<h1>`. It stays inside `<main>`.

**What stays:**

- All texts, their order and all classes. The page looks as now, on laptop and phone.
- The box `wrap` only puts two parts side by side, so it stays a `<div>`.
- None of the five sits inside another.

**Example.** `<div class="band">…</div>` becomes `<header class="band">…</header>`.
