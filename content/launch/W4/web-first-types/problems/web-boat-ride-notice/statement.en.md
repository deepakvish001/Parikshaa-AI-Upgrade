The board at Kamal Ghat tells people what a boat ride costs. Today it is wrong: one person with one bag should pay `₹55`, and the page says `₹4015`. **Repair the three wrong values in `notice.ts`.** You need no TypeScript for this: here is all of it.

A name can say what it holds. The word after the colon is its **type**:

```ts
const seats: number = 4;
const river: string = "Ganga";
const full: boolean = true;
```

`number` is a number, `string` is a text in quotes, `boolean` is `true` or `false`.

When a value does not fit its type, you get an error such as `Type 'string' is not assignable to type 'number'`. It means: here is a text, and a number was expected. Beside it stand the file and the line.

What the board should say:

- One ride costs 40 rupees and one big bag 15 rupees.
- There are no rides today. The page then says `No rides today`.

**The words after the colons are right: keep them, and change only the values.** In `notice.ts`, do not use `any`, `as` or a `@ts-` comment. The file `promise.ts` only checks that the types stay; you need not open it.

**Example.** One person with a bag pays `₹55`. Two people with a bag each pay `₹110`.
