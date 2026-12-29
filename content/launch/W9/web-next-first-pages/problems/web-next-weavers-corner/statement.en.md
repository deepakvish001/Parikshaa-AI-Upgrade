**Make a visitor's question stay while walking through the three weaver pages** (`/weavers`, `/weavers/dyes`, `/weavers/looms`). Each has a small menu and a field "Question for the weavers", and clicking a link loses what was typed.

Each of the three pages brings its own menu and its own field: look at the files in `app/weavers`.

The menu and the field should be written in one place only, not three times.

- You may change the three pages and make new files. The rest is read-only.
- Each page of the corner shows the menu (`<nav>` with `aria-label="Weavers' corner"` and its three links) once, the field once, and its own `<main>` with its own heading once.
- The top of the site, with the name of the fair, is there once, as now.
- The home page `/` does not show the corner's menu or the field.

**Example.** On `/weavers`, type `Does indigo fade?` and click `Dyes`. The heading is now `Dyes`, and the field still holds `Does indigo fade?`. The same is true after `Looms`, and on the way back.

When a visitor leaves the corner, the question may be lost.
