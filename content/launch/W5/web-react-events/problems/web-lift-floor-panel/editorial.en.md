## The idea

`onClick` wants a function. But `onGo` alone is not enough here, because it must also hear which floor. So we write a small function on the spot, `() => onGo(floor.sign)`. Nothing runs while the panel is drawn. At the click React calls the small function, and that one calls `onGo` with the right sign.

## Step by step

**1. Look at what the row already knows.** Inside `map`, the name `floor` stands for the floor of this one row:

```jsx
{floors.map((floor) => (
  <li key={floor.sign}>
```

**2. Write the small function on the button.**

```jsx
<button type="button" onClick={() => onGo(floor.sign)}>Floor {floor.sign}</button>
```

Each round of `map` makes a new function, and each one remembers its own `floor`. So four buttons have four functions, and there is no need to ask later which button it was.

**3. Leave it on the button.** The rest of the row is only text to read. Another building brings other floors, and the same line works for them.

## Common mistakes

- **`onClick={onGo(floor.sign)}`.** This is a call, not a function. The lift makes 4 trips while the panel is drawn, and the buttons do nothing after that.
- **`onClick={onGo}`.** React calls it with its own event object, not with a sign. The screen says `No such floor`.
- **The place in the list in place of the sign.** In the clinic both are the same by luck. In the market building `Floor B1` stands at place 0, and the lift goes to the wrong floor.
- **`onClick` on the `li`.** Then a click on the name of the place calls the lift as well.

## The whole solution

[[code-tabs]]
