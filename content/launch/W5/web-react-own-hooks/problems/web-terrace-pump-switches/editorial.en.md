## The idea

Three cards need the same few lines: a state that is on or off, and two functions that change it. A component cannot lend its state lines to another one, but a function can hold them. A function that calls hooks is itself a hook. Its name starts with `use`, so that everyone, and the linter too, knows that the rules of hooks hold for it.

## Step by step

**1. Move the state out.** The line `useState` goes from the pump into the hook. What the pump had written as `false` is now a parameter:

```jsx
export function useSwitch(startsOn = false) {
  const [on, setOn] = useState(startsOn);
```

**2. Give back what a card needs.** Not `setOn` itself, but two functions with clear names. The caller cannot set the switch to something odd.

**3. Let the next state come from the one before.**

```jsx
const flip = () => setOn((was) => !was);
```

React calls the inner function with the newest value. The second flip in the same click sees what the first one did.

**4. Take no parameters.** The page writes `onClick={flip}`, so the button calls `flip` with the click event. Our function has no parameter, and the event is dropped.

**5. Use it.** The pump now has one line in place of its state. Each call of `useSwitch` makes a state of its own: the hook shares the code, not the value.

## Common mistakes

- **`flip(value)` with a value that may be left out.** A click hands over an event, and that is a value too. The switch goes to `On` and never leaves it.
- **`setOn(!on)`.** Both flips of a test read the same old `on`. The fan is `On` after the test.
- **`turnOff` that only flips.** It is right as long as the pump runs. Press **The tank is full** once more, and the pump starts.
- **The pump keeps its own state.** The page looks right, but the same lines now live in two places, and the next repair reaches only one of them.

## The whole solution

[[code-tabs]]
