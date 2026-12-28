Ek dukaan ghante ke hisaab se scooter deti hai. Uske do forms hain, aur types har form ke shape se nikalti hain. **`checkers.ts` likho.** Baaki files fixed hain: `forms.ts` me shapes hain, aur `return.ts` me doosre form ke checkers.

- `Checkers<F>`: `F` ki **har** field ka ek checker. Wo field ki value leta hai, usi field ki apni type me, aur poora form. Badle me text deta hai, ya sab theek ho to `null`.
- `Problems<F>`: `F` ki kuch fields ke liye text, ya kisi ke liye nahi.
- `check(form, checkers)` problems deta hai, **form ki fields ke order me**, checkers ka order jo bhi ho. Sahi field chhod di jaati hai.
- `rentalCheckers`, `RentalForm` ke liye:

| Field | Kab galat | Text |
|---|---|---|
| `name` | khaali ya sirf spaces | `Write the rider's name.` |
| `age` | khaali ya 18 se kam | `The rider must be 18 or older.` |
| `hours` | khaali, 1 se kam ya 12 se zyada | `Hours go from 1 to 12.` |
| `helmets` | khaali ya 1 se kam | `Take at least 1 helmet.` |
| `helmets`, `pillion` ke saath | khaali ya 2 se kam | `Take at least 2 helmets.` |

`pillion` kabhi galat nahi hota. `for (const key in form)` keys ko unki type ke saath deta hai; `Object.keys` sirf texts deta hai.

`rules.ts` me aisi lines hain jinhe tumhari types ko rokna hai, har ek `@ts-expect-error` ke neeche. `checkers.ts` me `any` ya `as` mat lagao.

**Example.** Khaali form par Book dabao: chaar errors dikhte hain, aur focus name me hota hai.
