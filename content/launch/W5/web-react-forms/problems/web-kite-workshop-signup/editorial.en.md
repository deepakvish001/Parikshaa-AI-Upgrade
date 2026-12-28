## The idea

An error on the page answers two questions with yes. Is the value wrong? Has the person had a chance to write it? The first answer follows from the value, so it is worked out each time. Only the second must be remembered: which fields have been left.

## Step by step

**1. Put the rules in one place.** Each rule takes the text and gives back the error, or `""`.

```jsx
phone: (text) => (/^\d{10}$/.test(text) ? "" : "Write 10 digits"),
```

The rules stand in the order of the page. Step 4 needs that.

**2. Remember the values and the fields that were left.** The error follows from both:

```jsx
const errorOf = (field) => (left[field] ? rules[field](values[field]) : "");
```

Nobody has to take an error away. When the tenth digit comes, the rule gives `""`.

**3. Tie each field.** `tie(field)` gives a field all it needs: its value, both handlers, `aria-invalid` and `aria-describedby`. A screen reader then reads the error together with the field.

**4. Send the form.** Mark all fields as left, then look for the first wrong one.

```jsx
const wrong = Object.keys(rules).find((field) => rules[field](values[field]) !== "");
```

If there is one, it gets the focus. If there is none, the result is written.

**5. Mind the blur.** With Enter in Phone, moving the focus to Full name also leaves Phone. So `onBlur` runs in the middle of sending. It must build on the newest state:

```jsx
onBlur: () => setLeft((before) => ({ ...before, [field]: true })),
```

## Common mistakes

- **Marking a field in `onChange`.** The first digit is already called wrong.
- **Keeping the error text in state and setting it only in `onBlur`.** The number is right, but the red text stays until the field is left.
- **`focus()` in a loop over all wrong fields.** The last one wins.
- **`setLeft({ ...left, [field]: true })`.** `left` is the old list here. Leaving Phone wipes out what sending has just marked, and two errors are missing.

## The whole solution

[[code-tabs]]
