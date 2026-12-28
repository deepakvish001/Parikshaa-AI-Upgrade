## The idea

`Action` adds a look and two safe choices to the browser's own link and button. All else should pass through it as if it were not there. So it names only what it changes, and gives the rest on untouched.

## Step by step

**1. Take out one prop, keep the rest together.**

```jsx
export default function Action({ className = "", ...given }) {
```

`given` now holds `href`, `onClick`, `disabled`, `aria-expanded`, the words in `children`, and whatever the page thinks of next year.

**2. Join the classes.** Keep ours and add the page's.

```jsx
const classes = `action ${className}`.trim();
```

The default `""` is there because `undefined` in a template becomes the word `undefined`.

**3. `href` picks the tag.** An `a` goes somewhere, a `button` does something. Save the bill is both in turn: a disabled button until there is a bill, then a link.

**4. Use the order.** When a prop comes twice, the later one wins.

```jsx
<button type="button" {...given} className={classes} />
```

`type` stands before `given`, so the page may say `submit`. `className` stands after it, so the joined classes stay.

**5. `ref` needs no line of its own.** In React 19 it is an ordinary prop. It sits in `given` and lands on the real `button`. That is how `seatAction.current.focus()` in the page reaches it.

## Common mistakes

- **`className="action" {...props}`.** The page's class replaces yours, and the red button is no longer an action.
- **No `type`.** In a form a plain `button` means submit, so One more sends the prints.
- **A list of known props.** It works until someone needs `target` or `aria-describedby`.
- **`ref` on a wrapper.** A `span` cannot take the focus. After No, go on it is lost, and a keyboard user starts again at the top.

## The whole solution

[[code-tabs]]
