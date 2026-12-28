The biology class goes to the lake, and everyone fills in one form. **Put `listen` in `form.ts` right**: it reads the form and gives a `Slip` to `showSlip`. The other files are fixed. Open `slip.ts` first.

The names in the form are `name`, `guest`, `bring` (four boxes with the same name) and `bus`.

| In the form | On the slip |
|---|---|
| Your name | the name, without spaces around it |
| Guest is `Pooja` | `Guest: Pooja` |
| Guest is empty, or only spaces | `Comes alone` |
| Fruit and Frisbee are ticked | `Brings 2: Fruit, Frisbee` |
| No box is ticked | `Brings nothing` |
| The bus is ticked, or not | `Seat on the bus` or `Finds their own way` |

- The slip changes when the form is sent, by the button or with Enter. The page must stay open.
- When the form is sent again, the slip shows only the new answers.

**The types must agree.** The file you get has one type error, but more than one mistake: try the page as well. Do not silence the error: no `any`, no `as`, no `@ts-` comment, and no `!` after a value.

**Example.** With only the name `Kiran Toppo`, the slip says `Kiran Toppo`, `Comes alone`, `Brings nothing`, `Finds their own way`.
