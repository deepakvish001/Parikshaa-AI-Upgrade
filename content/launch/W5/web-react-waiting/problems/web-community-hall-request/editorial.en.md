## The idea

A form that is sent has one result, and everything on the page follows from it: faults, clash, receipt, focus and the texts in the fields. So keep **the last answer together with what was written**, and draw the form from that.

## Step by step

**1. One action that returns the next state.**

```tsx
const [{ written, answer }, action] = useActionState(send, { written: empty, answer: null });
```

`send` gets the `FormData`, waits for the server and returns both parts. A new answer replaces the old one whole, so no fault can stay behind.

**2. Give the texts back.** After an action React resets a form whose fields are not controlled. A reset puts back the default, not nothing. With `defaultValue={written[name]}` the default is what the user sent, or empty after a receipt.

**3. The button knows its form.** `useFormStatus` tells a component **inside** the form that its action is running. In `HallForm` itself it would always say `false`. A disabled submit button also stops Enter.

**4. Tie the fault to the field.** `aria-invalid` says that something is wrong, `aria-describedby` reads the text aloud when the focus arrives. An effect on `answer` moves the focus once per answer, after the new faults are on the page.

## Another way

Four controlled values, `onSubmit` with `preventDefault`, and two more states for the answer and for sending. It is longer, but the fields never empty by themselves.

## Common mistakes

- **Fields with no default.** Everything is right until the first refusal: then the user writes all four again.
- **Adding new faults to the old ones.** A field that was put right stays red.
- **Button text without `disabled`.** A second press waits in line, and the hall gets two requests.
- **Focus moved in the action.** The faults are not on the page yet, so there is nothing to find.

## The whole solution

[[code-tabs]]
