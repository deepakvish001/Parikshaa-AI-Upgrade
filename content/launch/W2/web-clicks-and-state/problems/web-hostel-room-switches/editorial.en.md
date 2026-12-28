## The idea

Each switch already knows its own state: it is written on the button, in `aria-pressed`. So we need no extra variable. A click **reads** the state of that one button, writes the opposite, and then the total is worked out again from all the switches.

## Step by step

**1. Ask if a switch is on.** An attribute is always text. The text `"false"` is not empty, so for JavaScript it counts as true. That is why we compare:

```js
const isOn = (button) => button.getAttribute("aria-pressed") === "true";
```

Now `isOn(button)` is a real `true` or `false`, and `!` turns it round.

**2. Give every switch its own listener.** Walk over the switches. In each round, `button` is one of them, and the function inside remembers which one:

```js
for (const button of switches) {
  button.addEventListener("click", () => {
    button.setAttribute("aria-pressed", String(!isOn(button)));
    showPower();
  });
}
```

`String(…)` makes text again, because an attribute holds text.

**3. Work out the total from the start.** `showPower` begins with 0, walks over all switches and adds the watts of those that are on. `dataset.watts` is text too, so `Number` comes before the adding.

Why not only add 70 or take 70 away? It can work, but then you must know the total at the start, and the lamp was on before you came. Counting again is always right.

## Common mistakes

- **`if (button.getAttribute("aria-pressed"))`.** Both `"true"` and `"false"` pass this test, so the fan never goes on.
- **One variable `on` for all.** Switch on the fan, then click the tube light: the variable says "on" already, so the tube light goes off instead of on.
- **A total that starts at 0.** The night lamp is forgotten, and the fan alone shows 70 in place of 75.
- **Changing the name to "Fan on".** A screen reader already says "Fan, pressed" because of the attribute. With both, people hear it twice, and "Fan off, not pressed" is a riddle.

## The whole solution

[[code-tabs]]
