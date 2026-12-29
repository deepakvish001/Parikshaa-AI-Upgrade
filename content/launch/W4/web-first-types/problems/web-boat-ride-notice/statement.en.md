**Repair the three wrong values in `notice.ts`.** It feeds a board that shows the price of a boat ride. One person with one bag should pay `₹55`, but the page says `₹4015`. You need no TypeScript for this: here is all of it.

The word after the colon is the **type** of a name:

```ts
const seats: number = 4;
const river: string = "Ganga";
const full: boolean = true;
```

`number` is a number, `string` is a text in quotes, `boolean` is `true` or `false`.

A value that does not fit its type gives an error such as `Type 'string' is not assignable to type 'number'`: here is a text, but a number was expected. The file and line are shown beside it.

The board must say:

- One ride costs 40 rupees and one big bag 15 rupees.
- There are no rides today. The page then says `No rides today`.

**The types after the colons are right: keep them, and change only the values.** In `notice.ts`, do not use `any`, `as` or a `@ts-` comment. `promise.ts` only checks that the types stay; you need not open it.

**Example.** One person with a bag pays `₹55`. Two people with a bag each pay `₹110`.
