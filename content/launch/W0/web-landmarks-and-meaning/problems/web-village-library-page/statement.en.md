The page of Gyan Jyoti Village Library looks fine, but every part is a `<div>`. Meena uses a screen reader. She wants to jump straight to the new books, and her reader finds no parts on this page. **Change the tags in `index.html`** so that each part says what it is.

Five boxes become five elements, each used **once**:

- `<header>`: the box `band`, with the library's name and place
- `<nav>`: the box `links`, with the four links
- `<main>`: the box `desk`, with what only this page is about, the new books and how to borrow them
- `<aside>`: the box `beside`, with things that stand next to the topic, the opening hours and the story hour
- `<footer>`: the box `end`, with the line about the librarian

The line "New books this week" becomes the page's only `<h1>`. It stays inside the `<main>`.

**What stays the same:**

- All texts, their order and all classes. The page must look as it does now, on a laptop and on a phone.
- The box `wrap` only puts two parts side by side. It means nothing, so it stays a `<div>`.
- None of the five sits inside another.

**Example.** `<div class="band">…</div>` becomes `<header class="band">…</header>`: a new name at the start and at the end, the same class.
