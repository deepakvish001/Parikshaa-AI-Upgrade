## The idea

Only one thing on a page has the focus: here a field, never the panel around it. `:focus-within` turns that round. It is true for an element when the focus is on it **or on anything inside it**. So the panel can answer to its fields, and no script has to follow the focus.

## Step by step

**1. The panel.** The rule changes colours and adds a shadow. The border keeps its `2px`, so nothing on the page moves:

```css
.panel:focus-within {
  background: rgb(255, 255, 255);
  border-color: rgb(31, 58, 104);
}
```

**2. The parts inside.** The state may stand in the middle of a selector. This reads "the number inside the panel that has the focus":

```css
.panel:focus-within .step { background: rgb(184, 50, 42); }
```

**3. The help line.** `visibility: hidden` hides a line and keeps its place; `visible` shows it. With `display: none` the panels below would jump each time.

**4. Going back.** There is nothing to write. When the focus leaves, the rule no longer fits, and the look at rest returns.

## Common mistakes

- **`.panel:focus`.** A section cannot take the focus, so the rule never fits.
- **Naming the fields.** `.panel:has(input:focus)` forgets the address, the list and the button. `:has(:focus)` would be right, and says the same as `:focus-within`.
- **`:focus-visible` here.** That is the state for a ring. After a mouse click on a button it is not true, yet the clerk is working in that panel.
- **Taking the field's ring away.** The panel says which part; the ring still has to say which field.

## The whole solution

[[code-tabs]]
