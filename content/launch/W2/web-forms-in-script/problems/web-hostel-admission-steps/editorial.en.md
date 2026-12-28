## The idea

Remember one thing only: the number of the step. What was typed is in the fields anyway, and everything else can be worked out: what is seen, which buttons are there, the summary, whether the guardian is asked for.

## Step by step

**1. One function shows a step.** `goTo(number)` sets the sections, the list, the buttons, the summary and the focus. `Next`, `Back` and `Change` only call it. So nothing can be forgotten in one of the ways.

**2. Check one step.** `FIELDS[step]` names its fields. `filter` checks them all, and the first wrong one gets the focus.

**3. One question about the guardian.**

```js
const needsGuardian = () => [15, 16, 17].includes(Number(valueOf("age")));
```

The row, the check and the summary all ask this function, so they always agree. The old number may stay in its hidden field.

**4. Enter.** Enter sends the form, also from step 1. So the handler looks at the step first:

```js
if (step < LAST) {
  goNext();
  return;
}
```

But before that the browser looks at all `required` fields, seen or not. `form.noValidate = true` switches this off, because the messages are ours.

## Common mistakes

- **The browser's checks stay on.** Enter in step 1 finds the empty `#room`, which is hidden. The form is not sent and the page shows nothing; Chrome writes a line in the console only.
- **Asking whether the phone field has text.** Asha is 19 now, and the summary still shows `9876543210`.
- **Every `submit` is the last one.** Enter after the name says `Form sent for Farah`, without an age or a room.
- **No `focus()` after a move.** On the way to step 3 the pressed `Next` is hidden and the focus is lost. A screen reader user does not hear that a new step is there.

## The whole solution

[[code-tabs]]
