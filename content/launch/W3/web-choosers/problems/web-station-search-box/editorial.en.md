## The idea

The focus never leaves the field, or typing would stop. So the page needs a second pointer inside the list: the **active option**. It is one number in the script. The colour, `aria-selected` and `aria-activedescendant` are three ways to show that number. Keys change it, the mouse changes it, and nobody else may keep a copy.

## Step by step

**1. One function sets the active option.**

```js
function setActive(at) {
  active = at;
  [...list.children].forEach((row, i) => row.setAttribute("aria-selected", String(i === at)));
  if (at === -1) field.removeAttribute("aria-activedescendant");
  else field.setAttribute("aria-activedescendant", list.children[at].id);
}
```

`aria-activedescendant` tells a screen reader: the focus is in the field, but read this row now. That is why each option needs an id.

**2. One function shows the list.** `show(stops)` builds the rows, sets `hidden` and `aria-expanded`, and starts with no active option. Closing is `show([])`. The two states can never disagree.

**3. Go round with the arrows.** Down from the last row gives 0 through `%`. With none active, `active` is -1: Down leads to 0 by itself, and for Up we start from 0, so one step back is the last row.

**4. Let the pointer use the same number.** `mousemove` calls `setActive` with the row under the pointer. The next `ArrowDown` goes on from there. A `:hover` colour alone would give the page two active rows.

**5. Hold on to the focus during a click.** A press of the mouse first takes the focus out of the field. `blur` closes the list, and the click falls on nothing:

```js
list.addEventListener("mousedown", (event) => event.preventDefault());
```

**6. A choice lasts until the text changes.** `choose` writes the field by script, which sends no `input` event. So every `input` event is a person's change, and it takes the ticket back.

## Common mistakes

- **"No stop found" as a row in the list.** Then it is an option, and Enter books a ticket to it. Text about the list belongs beside the list.
- **The old ticket stays.** The field says "Rampur Kal" and the board still sells Rampur Kalan.
- **`mouseenter` for the pointer.** It also comes when the list opens under a resting mouse, and a row becomes active that nobody pointed at. `mousemove` needs a real movement.
- **Escape empties at once.** One key press then throws away the typing, when only the list was in the way.

## The whole solution

[[code-tabs]]
