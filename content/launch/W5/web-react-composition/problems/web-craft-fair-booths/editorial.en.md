## The idea

A frame does not need to know what it frames. Whatever the page writes between `<Booth>` and `</Booth>` comes to the part as one more prop, `children`. The booth decides where it stands, and the page decides what it is.

## Step by step

**1. Take the content and place it.**

```jsx
export default function Booth({ name, children }) {
```

`{children}` in the box is enough for a line, a list, a field and a part with its own state. The booth needs no `if` for any of them.

**2. Remember one thing: open or not.** The state is in `Booth`, so each of the five booths has its own. The same value goes to the button, `aria-expanded={open}`, and a screen reader says what the eye sees.

**3. Hide, do not take out.**

```jsx
<div className="booth-body" hidden={!open}>
```

With `hidden` the box is not seen and Tab does not stop in it, but it is still in the page. So the field keeps its text and the counter keeps its number.

**4. The empty case.** `children ?? …` shows the other text when there are no `children` at all. It stands inside the same box, so it folds too.

## Common mistakes

- **`{open && <div>{children}</div>}`.** It looks right until someone has typed. When the content leaves the page, React drops its state, and the field comes back empty. Do this only when it should start afresh.
- **A `text` prop for the content.** It works for one line and fails at the list.
- **`aria-expanded="true"` written as fixed text.** The booth folds, and a screen reader still calls it open.
- **The empty text beside the folding box.** Four booths fold and the fifth does not.

## The whole solution

[[code-tabs]]
