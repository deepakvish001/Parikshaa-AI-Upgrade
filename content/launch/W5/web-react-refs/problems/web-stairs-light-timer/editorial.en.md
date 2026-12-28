## The idea

This component remembers three things. Is the light on, and how many presses were there? Both are on the page, so both are state. The third is the number that `setTimeout` gives back. It is needed to stop the time, and nobody ever sees it. A value that must be remembered but draws nothing belongs in a ref.

## Step by step

**1. State for what is seen, a ref for the number.**

```jsx
const [lit, setLit] = useState(false);
const [presses, setPresses] = useState(0);
const timer = useRef(null);
```

**2. The switch ends the old time first.** Then it starts a new one and stores its number:

```jsx
clearTimeout(timer.current);
timer.current = setTimeout(() => setLit(false), LIGHT_TIME);
```

At the first press there is no number yet. `clearTimeout(null)` does nothing, so no `if` is needed.

**3. Keep on** clears the time too and starts none. Without the first line an earlier press would still put the light off.

**4. Two floors, two refs.** Every `StairLight` on the page has its own state and its own ref. Nothing has to be shared or told apart.

## Why not something else?

- **`let timer` inside the component.** `setLit(true)` draws the component again, which means the function runs again, with a new empty `timer`. The next press has nothing to clear.
- **`let timer` outside the component.** It outlives the draw, but there is only one for both floors. A press upstairs stops the time downstairs, and that light never goes off.
- **The presses in a ref.** `presses.current += 1` changes the number but draws nothing. While the light is already on, `setLit(true)` changes nothing either, so the page keeps the old count.
- **The number in state.** It works, but asks for a draw that shows nothing new.

A question that decides it: does the page look different when this value changes? Yes: state. No: ref.

## The whole solution

[[code-tabs]]
