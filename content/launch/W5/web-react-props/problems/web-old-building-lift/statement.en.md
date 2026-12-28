Rose Mansion has an old cage lift and one call button on each floor. But all of them say `Floor ?`, and a press does nothing. **Finish the component `CallButton` in `call-button.jsx`.** The house, `old-building.jsx`, is given. It gives every button three props:

```jsx
<CallButton floor={3} isHere={at === 3} onCall={sendLift} />
```

- `floor`: the number of the floor
- `isHere`: true when the lift stands at this floor, else false
- `onCall`: a function. Call it with the floor number, like `onCall(3)`, and the house sends the lift there.

To run something when a button is pressed, give it `onClick` with a function in braces, for example `onClick={() => alert("Hello")}`. React keeps this function and runs it at each press, not before.

Each call button is a real `<button>` with the class `call`, so it works with the keyboard too:

- its text is `Floor` and the number, like `Floor 3`
- its attribute `aria-pressed` gets `isHere`. This lights the button of the floor where the lift is.
- a press sends the lift to that floor, and the sign `#where` at the top says so

**Example.** At the start the sign says `The lift is at floor 2`. Press `Floor 4`: the sign says `The lift is at floor 4`, and only that button is lit.
