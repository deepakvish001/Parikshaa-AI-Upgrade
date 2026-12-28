Rohan plays for Kaveri Cricket Club and cannot use a mouse. On this page he presses Tab eleven times, through two menus, before the first team sheet. His friend Zoya listens to the same page: her screen reader finds two menus and cannot tell them apart. **Change `index.html`** so that both get there quickly.

1. **Skip the menus.** The first Tab on the page reaches a new link, `Skip to fixtures`. Give it `class="skip"`: the styles keep such a link out of sight and show it while it has the focus. Enter on it takes the user to the `<main>`: the **next** Tab reaches "Team sheet, 3 January".
2. **Two names.** For a screen reader, the menu on top has the name `Main menu` and the menu with the five teams has the name `Teams`. The reader adds the word "navigation" itself, so keep it out of the names.
3. **Where am I?** This is the page "Fixtures". A screen reader says "current page" at that link in the main menu, and at no other. The styles then give the link a light background; you need no class for it.

All other texts and links stay the same.

**Example.** Rohan opens the page and presses Tab, Enter, Tab. The focus is on "Team sheet, 3 January": three keys, not 12.
