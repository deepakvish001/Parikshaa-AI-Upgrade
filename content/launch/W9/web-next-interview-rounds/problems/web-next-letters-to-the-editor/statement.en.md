**Build one desk for `/letters` and `/letters/[id]`: the list, and one thing beside it.** Work in the open files; you may add more. `lib/letters.ts` holds the letters, and `components/letters.module.css` has a two-column class `desk`. Today each letter is a page without the list.

| Address | Beside the list |
|---|---|
| `/letters` | The text `Choose a letter from the list.` |
| `/letters/113` | The letter: title as an `<h2>`, date, ward, text and writer |
| `/letters/999`, any unknown id | The heading `No such letter`, as an `<h2>`. The server answers with status 404 |

Everywhere the only `<h1>` is `Letters to the editor`, on top. For a letter the browser tab shows `Who sweeps the ghat steps? | Nadipur Today`.

**The list** is a `<nav>` named `Letters`. Each of the 14 letters is one `<li>` with one link (its title) and its writer. The server's HTML always holds it. Only the open letter's link has `aria-current="page"`: after a click, after **Back** and **Forward**, and when the address is opened directly.

**Find a letter** is the field above the list. It keeps letters with the typed text in their title or writer's name. Capitals and small letters are the same; spaces at the ends do not count. If none are left, the list says `No letter found`. The open letter stays open whatever is typed.

**From letter to letter** the list stays as it is: typed text, found letters and the scroll position of the list's own box, also after **Back** and **Forward**. The typed text does not go into the address, and the site is never loaded again.

**For a screen reader**, focus goes to the letter's `<h2>` when a letter is opened from the list.

**On a phone narrower than 700 px** one of the two is seen:

- `/letters` shows the list, without the text beside it.
- `/letters/113` and `/letters/999` show what is beside the list, with a link `All letters` to `/letters` above it. The list comes back as it was, with the typed text.
- Nothing scrolls sideways.

From 700 px both are seen, and `All letters` is not.

Example: type `savita` on a phone, open "The river is not a bin", press `All letters`. The field still holds `savita`, and its two letters are there.
