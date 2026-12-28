People who look up the camp have many tabs open. A tab that says only `Questions` could belong to any site. From now on every tab ends with the camp's name and carries its red drop.

| Address | The tab says |
|---|---|
| `/` | `Raktdaan Camp` |
| `/groups` | `Blood groups · Raktdaan Camp` |
| `/questions` and every page below it | its own title, then ` · Raktdaan Camp` |
| `/poster` | `Give blood. Save three.` and nothing else |

- Write the camp's name **once**, in `app/layout.tsx`. The pages keep their short titles, and a page that somebody adds next month gets the name by itself.
- The poster is printed with its title on top. So `app/poster/page.tsx` needs a title that takes nothing from the layout.
- The icon of every tab is `drop.svg` from the folder `public`. Its address is `/drop.svg`.

Files with a lock are ready: they already export their short titles, and the home page has none.

**Example.** `/questions/tattoo` exports the title `I have a new tattoo`. Its tab says `I have a new tattoo · Raktdaan Camp`, with the drop beside it.
