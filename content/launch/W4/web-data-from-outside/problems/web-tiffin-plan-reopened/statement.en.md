A tiffin service rewrote its page, but browsers still hold what last year's page saved, and sometimes only half a text. **Finish `openPage` in `open.ts`** so that the page always opens. The other files are fixed; `plan.ts` holds both shapes and the form `planForm`.

| `tiffin-plan` in `localStorage` | Shown | `#said` |
|---|---|---|
| nothing | `usual` | `New plan.` |
| a whole `Plan` | that plan | `Your plan is back.` |
| a whole `LastYearsPlan` | the same plan, remade | `Last year's plan was brought over.` |
| anything else | `usual` | `The saved plan could not be read. This is the usual one.` |

- **Whole** means every field has its type, `tiffins` and `perDay` are whole numbers from `0` to `6`, and a `Plan` has only days of `week`.
- **Remade:** the days in the order of `week`, unknown names left out, a missing note is an empty one. Save it at once.
- **Anything else:** first put the raw text, unchanged, in `tiffin-plan-broken`. Then save `usual` as the plan.
- Every change in the form is saved at once.

`JSON.parse` gives `any`: keep the value as `unknown`. Write no `any`, no `as`, no `@ts-` comment and no `!` after a value.

**Example.** **Open last year's save** shows Mon, Wed and Fri with `Tiffins a week: 6`. **Open again** then says `Your plan is back.`
