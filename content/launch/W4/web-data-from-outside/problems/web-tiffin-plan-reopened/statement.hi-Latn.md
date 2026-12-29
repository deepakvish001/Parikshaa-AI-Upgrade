**`open.ts` me `openPage` poora karo** taaki tiffin plan page hamesha khule, storage me jo bhi ho. Baaki files fixed; `plan.ts` me dono shapes aur `planForm` form.

| `localStorage` me `tiffin-plan` | Dikhe | `#said` |
|---|---|---|
| kuch nahi | `usual` | `New plan.` |
| poora `Plan` | wahi plan | `Your plan is back.` |
| poora `LastYearsPlan` | wahi plan, naya banaya | `Last year's plan was brought over.` |
| kuch aur | `usual` | `The saved plan could not be read. This is the usual one.` |

- **Poora** yaani har field sahi type, `tiffins` aur `perDay` `0` se `6` whole numbers, `Plan` me sirf `week` ke din.
- **Naya banaya:** din `week` order me, anjaan naam hatao, gayab note khaali. Turant save.
- **Kuch aur:** pehle raw text jaisa hai `tiffin-plan-broken` me. Phir `usual` save.
- Form ka har change turant save.

`JSON.parse` `any` deta hai: `unknown` rakho. `any`, `as`, `@ts-` comment, `!` mat likho.

**Example.** **Open last year's save** Mon, Wed, Fri, `Tiffins a week: 6`. **Open again** `Your plan is back.`
