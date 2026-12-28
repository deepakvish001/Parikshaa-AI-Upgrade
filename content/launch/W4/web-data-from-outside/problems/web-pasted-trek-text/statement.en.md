A trek leader sends each trek as text, and people paste it here. The page believes every text: for **km in quotes** it says `There and back: 7.57.5 km`. **Finish `readTrek` and `showReading` in `reading.ts`.** The other files are fixed; `Trek` and `Reading` are in `trek.ts`.

| The pasted text | `#card` | `#reason` |
|---|---|---|
| a trek | the card from `trekCard` | empty |
| not JSON, or nothing at all | empty | `This is not JSON.` |
| JSON, but no trek | empty | `This is JSON, but not a trek.` |

- A trek is an object with `place`, a text, and `km` and `seats`, both numbers. A missing field, or `"3"` in place of `3`, makes it no trek.
- `0` seats left is a real trek: the card says `Seats left: 0`.
- A good text removes the old reason, and a bad one the old card.

**The types cannot warn you here.** `JSON.parse` gives `any`, and TypeScript lets `any` pass everywhere. So keep the parsed value as `unknown`, and look at it before you use it. Write no `any`, no `as`, no `@ts-` comment and no `!` after a value.

**Example.** **Good text** gives the card `Kalsubai Peak` with `There and back: 13 km`. **Cut in half** then gives `This is not JSON.` and no card.
