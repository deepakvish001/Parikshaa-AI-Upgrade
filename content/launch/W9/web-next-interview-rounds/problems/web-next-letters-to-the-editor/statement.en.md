Readers of Nadipur Today go through the letters one after another. Today each letter is a page without the list, so they go back and search again each time.

**Build one desk for `/letters` and `/letters/[id]`: the list, and one thing beside it.** The open files are the place; you may add more. `lib/letters.ts` holds the letters, and `components/letters.module.css` has a class `desk` with two columns.

| Address | Beside the list |
|---|---|
| `/letters` | The text `Choose a letter from the list.` |
| `/letters/113` | The letter: its title as an `<h2>`, date, ward, text and writer |
| `/letters/999`, any unknown id | The heading `No such letter`, as an `<h2>`. The server answers with status 404 |

Everywhere `Letters to the editor` stands above as the only `<h1>`. The browser's tab shows `Who sweeps the ghat steps? | Nadipur Today` for a letter.

**The list** is a `<nav>` with the name `Letters`. Each of the 14 letters is one `<li>` with one link, its title, and its writer. The server's HTML always holds it. The link of the open letter has `aria-current="page"`, and no other link has it. This is right after a click, after **Back** and **Forward**, and when somebody opens the address itself.

**Find a letter** is the field above the list. It keeps the letters with the typed text in their title or their writer's name. Capital and small letters are the same, spaces at the ends do not count. With none left, the list says `No letter found`. The open letter stays open, whatever is typed.

**From letter to letter** the list stays as it is: the typed text, the letters that were found, and how far the reader has scrolled in the list's own box, also after **Back** and **Forward**. The typed text does not go into the address, and the site is never loaded again.

**For a screen reader**, the focus goes to the letter's `<h2>` when a letter is opened from the list.

**On a phone, narrower than 700 px**, one of the two is seen:

- `/letters` shows the list, without the text beside it.
- `/letters/113` and `/letters/999` show what is beside the list, and above it a link `All letters` to `/letters`. The list comes back as it was, with the typed text.
- Nothing scrolls sideways.

From 700 px on both are seen, and `All letters` is not.

Example: type `savita` on a phone. Open "The river is not a bin", then press `All letters`. The field still holds `savita`, and its two letters are there.
