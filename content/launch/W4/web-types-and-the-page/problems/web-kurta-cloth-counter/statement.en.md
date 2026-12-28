Rehana Cloth House cuts the kurta and the salwar of a set from one roll. The page opens with 2 and 3 metres and says `23 m, ₹4,140`. **Put `counter.ts` right**, so that `#result` shows the true bill. The other files are fixed.

- The bill is for both lengths together. `billText` in `bill.ts` writes it: metres as a plain number, money in whole rupees with commas, as in `7 m, ₹1,260`.
- The bill is there when the page opens, and it changes at every key typed in **Kurta (metres)** or **Salwar (metres)**.
- Lengths may have a part after the point: `2.5` and `0.5` give `3 m, ₹540`.
- Only numbers are typed in. If a field is empty, `#result` says `Write both lengths.`
- `0` is a length. A customer who wants no salwar writes `0` there, and `2` with `0` gives `2 m, ₹360`.

**The types must agree.** The file you get has type errors. After you mend the first ones, others may appear: they show the next step. Submit does not pass while there is one. Do not silence them: no `any`, no `as`, no `@ts-` comment.

**Example.** With `2` and `3` the page says `5 m, ₹900`.
