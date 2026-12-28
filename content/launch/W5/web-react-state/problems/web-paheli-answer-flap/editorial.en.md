## The idea

The flap has one fact to remember: is it open or not? A fact that changes while the page is in use is **state**. When state changes, React runs the component again, and the page follows. The words on the flap and on the button both come from this one fact.

## Step by step

**1. Ask React to remember it.**

```jsx
const [open, setOpen] = useState(false);
```

`useState(false)` gives back two things: the value now, and a function that changes it. `false` is only the first value.

**2. Let the page read it.** Two short choices, both made from `open`:

```jsx
<p id="flap">{open ? answer : "Think first"}</p>
{open ? "Hide answer" : "Show answer"}
```

**3. Change it on a click.**

```jsx
<button type="button" onClick={() => setOpen(!open)}>
```

`!open` turns `false` into `true` and `true` into `false`, so the same line opens and closes. We never touch the text ourselves. A real `button` answers Enter and Space too, with no extra work.

## Common mistakes

- **A plain variable.** With `let open = false`, a click changes the variable, but React does not know, so nothing is drawn again.
- **`setOpen(true)`.** The flap opens and can never be closed.
- **Words that stay.** The flap opens, but the button still says `Show answer`, because its text does not read the state.
- **Button words in a second state.** Read right after `setOpen(!open)`, `open` still has its old value, so the button is one click behind.
- **The answer typed into the component.** `A clay pot` is right for the first riddle only. Use the prop `answer`.

## The whole solution

[[code-tabs]]
