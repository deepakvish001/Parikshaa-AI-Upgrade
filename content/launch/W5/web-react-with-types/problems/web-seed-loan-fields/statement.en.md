**Write `Field` and the type of its props in `field.tsx`.** Every input of a seed loan form is a `Field`; so far it knows only its label, so nothing typed reaches the page. The other files are fixed. Keep the classes.

**Props of its own**

- `label` is always given.
- `unit` is a sign beside the input, `unitName` its words for a screen reader. They come together or not at all.

**The unit.** The sign stands in a `span` with the class `unit` and `aria-hidden="true"`, beside the input and outside the `label`. The accessible name of the input is `label`, a space and `unitName`: `Land in acres`. The class `quiet` hides words from the eye alone.

**All the rest goes to the `input`**: everything an `<input>` takes, events and `ref` too.

- `id`: the caller's is used, and the label belongs to it. Without one, the field makes its own.
- `className`: joined to `input`, as in `input number`.

**The types count.** `uses.tsx` holds uses that must be right and uses that must be refused; both count. Submit does not pass with a type error. Not allowed: `any`, `@ts-ignore`, `as unknown`, `as never`.

**Example.** `2` acres and a loan of `50000`: `The loan can be up to ₹40,000.`, and the page puts the focus in the loan field.
