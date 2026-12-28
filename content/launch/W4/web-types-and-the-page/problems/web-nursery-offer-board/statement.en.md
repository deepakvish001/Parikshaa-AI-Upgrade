Hariyali Nursery has a card for every plant, and a board by the gate that repeats the cards in one line each. The board stops after the first plant. **Write the function `boardLine` in `board.ts`**: it takes one card and gives its line. The other files are fixed.

Each card has a `.name` and a `.price`. Many cards have no old price (`.old`), no badge (`.offer`), or neither.

| The card has | The line |
|---|---|
| all four parts | `Hibiscus ₹90, was ₹120 (Monsoon offer)` |
| no badge | `Rose ₹150, was ₹180` |
| no old price | `Jasmine ₹70 (New)` |
| only name and price | `Marigold ₹25` |

- A badge can be there with no text in it. That counts as no badge: no brackets.
- Copy the words and prices as they stand on the card.

**The types must agree.** The file you get has type errors: each one is a place where the page can stop. Submit does not pass while there is one. Do not silence them: no `any`, no `as`, no `@ts-` comment, and no `!` after a value.

**Example.** For the shelf **Flowers** the board has four lines, from `Hibiscus ₹90, was ₹120 (Monsoon offer)` to `Marigold ₹25`.
