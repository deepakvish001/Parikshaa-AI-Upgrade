On Sardar Colony's rooftops the longest kite flight of each day goes on the board. The board gets the flyer and the minutes mixed up. **Correct `longest` and `split` in `record.ts`**; the other files are fixed.

A type can say what stands at each place of a short list, and how many places there are:

```ts
const seat: [string, number] = ["Coach S4", 32];
```

First a text, then a number, and nothing more. Without such a type, TypeScript only sees a list where any item is `string | number`: a text **or** a number.

Write the type of what each function gives. Then follow the errors.

| Function | Gives |
|---|---|
| `longest` | the flyer, then the minutes |
| `split` | the whole hours, then the minutes left over |

- When two flights are equally long, the first one in the list keeps the record.
- On a day without flights `longest` gives `Nobody` and `0`.

`promise.ts` only asks the compiler whether your types are right; nothing in it runs. Do not use `any`, `as` or a `@ts-` comment in `record.ts`.

**Example.** On **14 January** the record is `Meera Solanki` with `1 h 15 min`, and Yusuf's row says `0 h 25 min`.
