## The idea

Ask one question first: **who owns the chosen size?** If the page gives `value`, the page owns it, and the part is only a window onto it. If not, the part owns it and needs its own state. Everything else follows from that.

## Step by step

**1. Decide who owns it.** Only a missing prop is `undefined`. `0` and `null` are answers from the page.

```jsx
const [own, setOwn] = useState(defaultValue);
const pageDecides = value !== undefined;
const chosen = pageDecides ? value : own;
```

`chosen` is worked out on every draw. There is no second copy of the page's size, so there is nothing to bring up to date.

**2. A press.**

```jsx
if (!pageDecides) setOwn(size);
onChange(size);
```

When the page decides, the part changes nothing. It asks, and waits for the next `value`. If the page refuses, `value` stays the same, and so does the mark.

React's own `<input>` works in the same way: with `value` it is called **controlled**, with `defaultValue` **uncontrolled**.

## Common mistakes

- **`useState(value)`.** The state takes the first `value` and never looks again. A button of the page cannot reach it.
- **A copy, and an effect that follows `value`.** This looks right until the page refuses. `value` did not change, so the effect does not run, and the refused size stays marked.
- **`if (value)` or `value || own`.** Size `0` counts as not given.
- **`value ?? own`.** This keeps `0`, but loses `null`. After Start again the part goes its own way.
- **`onChange` in one way only.** Grandfather's button moves, and the shop's slip still has the old size.

## The whole solution

[[code-tabs]]
