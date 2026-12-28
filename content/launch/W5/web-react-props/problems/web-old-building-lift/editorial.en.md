## The idea

Props carry things down, from the house to the buttons. A press has to go the other way, up to the house. For that the house gives each button a function. The button does not know what a lift is. It only knows: when somebody presses me, I call `onCall` with my floor.

## Step by step

**1. Show the props.** `Floor {floor}` is the text, and `aria-pressed={isHere}` writes `true` or `false` into the attribute. The style sheet looks at this attribute, and a screen reader reads it out.

**2. Give `onClick` a function that makes the call.**

```jsx
<button type="button" onClick={() => onCall(floor)}>
```

Read it as two parts. `() => …` is a new function, and drawing the button only hands it over. `onCall(floor)` stands inside it, so it waits for the press.

**3. Follow one press.** The press runs your function. It calls `onCall(4)`, which is `sendLift` in the house. The house remembers 4 and draws itself again. Now `isHere` is true for the button of floor 4 and false for the others. You did not have to switch off the old light.

## Common mistakes

- **`onClick={onCall(floor)}`.** This calls the function while the button is being drawn, before anybody has pressed. All five buttons send for the lift at once, and the last one wins: the sign says floor 0, though nobody has pressed. And a press does nothing, because `onClick` got no function, only what `onCall` gives back.
- **`onClick={onCall}`.** Now a function is handed over, but React calls it with its own argument, the event of the click. The sign says `The lift is at floor [object Object]`.
- **`onClick={() => onCall}`.** The press runs a function that only mentions `onCall`. Without the brackets nothing is called, and the lift stays where it is.
- **A `div` with `onClick`.** It looks the same and works with the mouse. But Tab passes it by, and Enter does nothing. A `button` can do both by itself.

## The whole solution

[[code-tabs]]
