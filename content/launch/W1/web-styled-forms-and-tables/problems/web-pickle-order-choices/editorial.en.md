## The idea

There are two ways to change a form control. If only the colour is wrong, **give the browser your colour** and let it draw. If the shape must change too, **switch the drawing off and draw on the same `input`**. It stays a real checkbox, so the click, the label, the Space key and the screen reader go on working without a script.

## Step by step

**1. Colour for radios and slider.**

```css
form {
  accent-color: #b3311c;
}
```

`accent-color` is inherited, so one line on the form reaches all of them.

**2. Clear the checkbox.** After `appearance: none` the input is an empty box, and size, border and background are yours:

```css
[type="checkbox"] {
  appearance: none;
  width: 24px;
  height: 24px;
  background: #fff center / contain no-repeat;
}
```

The place and size of the image are set here already. The image itself comes later.

**3. One rule for each state.** `:checked` adds the red and `tick.svg`. `:disabled` comes after it and makes the box grey. A box that is both needs a rule of its own, because `:disabled` would also paint over the background of the ticked one:

```css
[type="checkbox"]:checked:disabled {
  background-color: #83746a;
}
```

Only `background-color` changes, so the tick stays.

**4. A ring for the keyboard.** `:focus-visible` is true when the browser finds that the user needs to see the focus. After Tab it is, after a click on a checkbox it is not.

## Common mistakes

- **`display: none` and a drawn box beside it.** The picture is right, and a click on the words works. But Tab passes over the box, and a screen reader does not find it.
- **`appearance: none` on every `input`.** The radios and the slider lose their drawing as well.
- **Forgetting closed and ticked together.** A white tick on pale grey cannot be seen.
- **`:focus` for the ring.** Then the ring comes after every mouse click too.

## The whole solution

[[code-tabs]]
