Two families keep one page for all their phone packs, so that nobody runs out of data on a trip. **Write the function `packText` in `pack.ts`**, which gives the line under one person's name. The other files are fixed.

Open `members.ts` first. A member may have no `pack` at all, and a pack may have no `gbLeft` yet. The line always has the same two parts:

`GB left: 1.5, days left: 12`

- Where a figure is missing, write `not known` in its place. Dadaji's phone has not told us its data yet: `GB left: not known, days left: 20`.
- Without a pack both figures are missing: `GB left: not known, days left: not known`.
- `0` is a figure like any other, and the most useful one here. All data used: `GB left: 0, days left: 9`. Last day: `GB left: 6, days left: 0`.

**The types must agree.** The file you get has a type error, and one card already says `undefined`. Submit does not pass while the error is there. Do not hide it: in `pack.ts` write no `any`, no `as`, no `@ts-` comment, and no `!` after a value.

**Example.** The **Verma** family has three cards. Rohit's says `GB left: 24, days left: 3`.
