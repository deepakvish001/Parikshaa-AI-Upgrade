At Gokul Milk Booth people order from a phone, from a laptop with a mouse, and some with the keyboard alone. Today the buttons never answer: nobody can see where they are or what is sold out. **Write `states.css`** so that every `.order` button shows its state. The button at rest is ready in `base.css`; do not change how it looks.

| State | What is seen |
|---|---|
| mouse over it | background `rgb(18, 52, 94)` |
| held down | it moves down by `2px` |
| reached with the keyboard | an outline: `3px`, solid, `rgb(217, 93, 20)`, with an offset of `3px` |
| sold out (`disabled`) | background `rgb(221, 227, 234)`, text `rgb(84, 98, 115)`, cursor `not-allowed` |

- The outline is for the keyboard only. After a click with the mouse there is **no outline** on the button.
- The sold-out button stays grey: with the mouse over it, nothing changes.
- When the mouse leaves, the button is as it was at rest.

A check cannot hold a button down, so for "held down" it only looks for the rule in your file. Try that one yourself.

**Example.** Press Tab once: "Order" beside Toned milk gets the orange outline. Click the same button with the mouse: no outline.
