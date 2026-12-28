The terrace of a housing society has three switches. The water pump keeps its on or off itself, and it works. The tank light and the lift room fan already call a hook named `useSwitch`, but that hook is an empty shell, so their buttons do nothing.

**Write `useSwitch` in `use-switch.js`, and use it in `water-pump.jsx` too**, in place of the state there. The other files are fixed. Keep the texts, ids and classes of the pump.

`const { on, flip, turnOff } = useSwitch(startsOn)`

- `startsOn` is `true` or `false`. Left out, the switch starts off.
- `on` is `true` or `false`.
- `flip` turns the switch from on to off, or from off to on. Two flips in one click bring it back to where it was.
- `turnOff` turns it off. A switch that is off stays off.

The page hands `flip` and `turnOff` straight to its buttons: `onClick={flip}`.

Each switch has its own state: a click on one never moves another.

**Example.** The page opens with the pump `Off`, the light `On` and the fan `Off`. Flip the light: it is `Off`, flip it again: `On`. **Test the switch** flips the fan twice, and the fan is still `Off`.
