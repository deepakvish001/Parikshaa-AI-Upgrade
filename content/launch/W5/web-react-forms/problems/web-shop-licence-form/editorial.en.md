## The idea

The form looks like five pages, but only one component should remember things. Two questions sort them out. What did the person write? That lives as long as the form does. Where are we? That changes with each step. Keep them apart, and Back can never lose a value, because it does not touch the values at all.

## Step by step

**1. All values in one object, above the steps.** `noValues` is made from `steps.js`, with empty text for each field.

```jsx
const [values, setValues] = useState(noValues);
```

**2. Where we are, in a second one.**

```jsx
const [at, setAt] = useState({ place: 0, tried: false, reviewed: false });
```

`tried` says that Next was pressed in this step. `reviewed` says that the review was open once. From then on a step can only be opened by a Change button, so Next always leads back to the review and Back is not shown.

**3. One door for every move.** Next, Back, Change and Send all call `go`.

```jsx
flushSync(() => setAt({ place, tried: false, reviewed: at.reviewed || place === REVIEW }));
heading.current.focus();
```

Usually React draws after your handler has ended. `flushSync` draws at once, so the new heading is there to be focused.

**4. Errors are worked out, not kept.**

```jsx
error={at.tried ? field.problem(values[field.name]) : ""}
```

An error goes by itself when its value is right.

**5. Next is the submit of the form.** Then Enter works too. Back has `type="button"`, so it sends nothing.

## Common mistakes

- **Each step keeps its own text.** The step leaves the page when you go on, and its state goes with it. Back shows empty fields.
- **`tried` is not set back.** Step 2 opens full of errors, before the person has written a letter.
- **Back without a type.** In a form that is a submit button. If it stands first, Enter in a field presses it, and the person goes back.
- **Change walks on.** To mend one letter in step 1, the person has to go through steps 2 and 3 again.

## The whole solution

[[code-tabs]]
