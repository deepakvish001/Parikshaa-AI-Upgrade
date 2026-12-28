## The idea

`Field` is an `<input>` with a label around it. So its props are the props of an `<input>` and a little more. Say it in just that way, and nothing has to be listed: not today, and not when somebody needs one more attribute next year.

## Step by step

**1. Borrow the type.** `ComponentProps<"input">` holds everything an `<input>` takes in React: attributes, events and `ref`. The type of `event` in `onChange` comes with it, and so does the error for `maxLenght`.

**2. The pair is a union.** Two props with a question mark would allow one without the other. A union names the two cases that make sense:

```tsx
type Unit =
  | { unit: string; unitName: string }
  | { unit?: undefined; unitName?: undefined };
```

`&` joins it to the rest.

**3. Take out what is yours, hand on the rest.** `...rest` collects every prop that we did not name, and `<input {...rest}>` gives them all to the input. In React 19 `ref` is a prop like the others, so it travels along.

**4. Settle the `id` once.**

```tsx
const inputId = id ?? ownId;
```

The label and the input both use `inputId`. If only one of them did, they would no longer belong together.

**5. Join the classes.** The caller wants to add to the look of the field, not to remove it.

**6. The sign is for the eyes.** A screen reader may read `ac` as two letters. So the sign is hidden from it, and the label holds the words `in acres`.

## Common mistakes

- **`className="input" {...rest}`.** The later one wins, so the caller's class replaces `input` and the box loses its look.
- **The caller's `id` on the input alone.** The label then points at an id that is not on the page, and the field has no name.
- **A list of attributes by hand.** `onBlur` and `aria-describedby` are missing in it, and no error appears.
- **`[name: string]: any`.** Every prop is allowed, the misspelt ones too.

## The whole solution

[[code-tabs]]
