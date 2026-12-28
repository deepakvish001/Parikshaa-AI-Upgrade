The phone book of Sitapuri works, but on an old phone the letters come slowly: each one waits until the long list of names is ready.

**Change `phone-book.tsx` so that the letters never wait for the list.** All other files are fixed. Keep `NameField`, `NameList`, the texts, ids and labels.

- **A letter first.** While somebody writes, a new letter is on the page before the list for it is.
- **An old list is marked.** While the list is still the one for older letters, `#results` has `aria-busy="true"` and looks pale. At all other times it has `aria-busy="false"`.
- **The right list soon after.** It is there within half a second of the last letter, and one letter draws the list only once.
- **The note pad is separate.** `Note` puts a name at the end of the pad, once only. `Rub all out` empties the pad. Neither draws the list.

The dark panel watches this for you: its first two numbers have to stay at 0. `Count from here` starts them again.

**Example.** Press `Count from here` and write `meera`: the page says `30 of 1500 names`, the panel `Letters that waited for the list: 0`. Now press `Count from here` again and note Meera Rao. She is on the pad, and `Lists drawn` is still 0.

Submit does not pass with a type error.
