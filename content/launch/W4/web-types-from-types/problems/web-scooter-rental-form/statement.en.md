**Write `checkers.ts`**: typed validation for the two forms of a scooter rental shop, with types that follow from each form's shape. The other files are fixed: `forms.ts` has the shapes, `return.ts` the second form's checkers.

- `Checkers<F>`: one checker for **each** field of `F`. It takes the field's value, in its own type, and the whole form. It gives a text, or `null` if all is well.
- `Problems<F>`: a text for some of the fields of `F`, or for none.
- `check(form, checkers)` gives the problems, **in the order of the form's fields**, whatever the order of the checkers. A right field is left out.
- `rentalCheckers`, for `RentalForm`:

| Field | Wrong when | Text |
|---|---|---|
| `name` | empty or only spaces | `Write the rider's name.` |
| `age` | empty or under 18 | `The rider must be 18 or older.` |
| `hours` | empty, under 1 or over 12 | `Hours go from 1 to 12.` |
| `helmets` | empty or under 1 | `Take at least 1 helmet.` |
| `helmets`, with `pillion` | empty or under 2 | `Take at least 2 helmets.` |

`pillion` is never wrong. `for (const key in form)` gives keys with their type; `Object.keys` gives plain texts.

`rules.ts` holds lines your types must refuse, each under `@ts-expect-error`. Do not use `any` or `as` in `checkers.ts`.

**Example.** Press Book on an empty form: four errors show, and the focus is in the name.
