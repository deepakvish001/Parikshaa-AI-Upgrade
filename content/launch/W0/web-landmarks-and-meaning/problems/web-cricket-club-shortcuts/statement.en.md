**Change `index.html`** so that keyboard and screen reader users get to the content quickly. Now Tab is pressed eleven times before the first team sheet, and the two menus sound the same.

1. **Skip the menus.** The first Tab on the page reaches a new link, `Skip to fixtures`. Give it `class="skip"`: the styles hide such a link and show it while it has focus. Enter on it takes the user to the `<main>`: the **next** Tab reaches "Team sheet, 3 January".
2. **Two names.** For a screen reader, the top menu is named `Main menu` and the menu with the five teams is named `Teams`. The reader adds "navigation" itself, so keep it out of the names.
3. **Current page.** This page is "Fixtures". A screen reader says "current page" at that link in the main menu, and at no other. The styles then give the link a light background; no class is needed.

All other texts and links stay.

**Example.** Open the page and press Tab, Enter, Tab. The focus is on "Team sheet, 3 January": three keys, not 12.
