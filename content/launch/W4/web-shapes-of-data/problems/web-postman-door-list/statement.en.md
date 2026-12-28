A new postman works from the old one's notebook. The old postman wrote down only what he knew, so some doors have no floor and some have no landmark. The page then says `Floor undefined.` **In `door.ts`, repair the type `Door` and the function `where`.** The other files are fixed.

First tell the type the truth: `house` and `name` are always there, `floor` and `landmark` may be left out. The compiler then points at each line of `where` that forgets this. Its message says `undefined`: that is what you read from a field that was left out. After a test, TypeScript knows more:

```ts
if (book.shelf !== undefined) {
  // here book.shelf is a number
}
```

`words.ts` has the words for a floor and for a landmark. Use them.

| What the notebook has | `where` gives |
|---|---|
| both | `Floor 2. Near the water tank.` |
| only a floor | `Floor 1.` |
| only a landmark | `Near the tailor's shop.` |
| neither | `Ask at the gate.` |

- Floor `0` is a real floor: `Ground floor.`
- A landmark that is an empty text counts as none.

`promise.ts` only checks the shape of `Door`. Do not use `any`, `as` or a `@ts-` comment in `door.ts`.

**Example.** On Station road, Rekha Pillai's letter says `Floor 2. Near the water tank.` and Dolly Fernandes's says `Ask at the gate.`
