## The idea

`card.querySelector(".old")` answers a question: is there such a part in this card? The answer is an element, or `null` when there is none. TypeScript writes that down as `Element | null`, and it does not let you read `.textContent` until you have asked which of the two you hold.

## Step by step

**1. Read the error with the page beside it.** `Object is possibly 'null'` and a board that ends after Hibiscus are the same fact. Rose has no badge, the search gives `null`, reading its text throws, and no plant after it gets a line.

**2. Ask before you read.** Keep the result in a constant and test it:

```ts
const part = card.querySelector(selector);
return part === null ? "" : part.textContent;
```

After the test, `part` is an `Element`, and reading its text is safe. All four parts need the same two lines, so they go into one small function, `textOf`.

**3. Put the line together.** Start with name and price, which every card has. Add `, was …` only when the old text is not empty, and the brackets only when the badge text is not empty. Because a missing part and an empty part both give `""`, one test covers both.

## Common mistakes

- **`!` after the search.** It means "trust me, this is never `null`". For the badge that is not true. A test written after it may still work today, but the types now call that test needless, and the next person removes it.
- **`?.` and nothing more.** The page no longer stops, but the missing text is `undefined`, and a template prints that word: `was undefined`.
- **`document.querySelector`.** It finds the first match on the whole page, so every plant gets the offer of Hibiscus. Search in the card.
- **Only asking whether the badge is there.** Tulsi has a badge with nothing in it, and the board shows `()`.

## The whole solution

[[code-tabs]]
