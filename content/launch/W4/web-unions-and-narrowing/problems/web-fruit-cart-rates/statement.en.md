Sarita writes her fruit rates on a board each morning and evening. Most prices are numbers; where there is no fixed rate she writes a few words. **Write the function `rateText` in `rate.ts`**, which gives the text beside one fruit. The other files are fixed.

Open `fruits.ts` first: a `price` is a `number` or a `string`.

| `price` | The text |
|---|---|
| the number `40` | `₹40 a kg, ₹20 for half` |
| the text `"ask at the cart"` | `ask at the cart` |

- A number is the rate for 1 kg. The second amount is half of it.
- The number `0` is a price too, for fruit that must go today: `₹0 a kg, ₹0 for half`.
- A text is shown exactly as she wrote it, even when it holds digits. `"2 for 90"` stays `2 for 90`, and `"5550142"`, the phone number to ring, stays `5550142`.

**The types must agree.** The file you get has a type error, and the page shows what it warns about: `₹NaN`. Submit does not pass while the error is there. Do not hide it: no `any`, no `as` and no `@ts-` comment in `rate.ts`.

**Example.** In the **Morning** the board says `₹60 a kg, ₹30 for half` beside Guava and `2 for 90` beside Pineapple.
