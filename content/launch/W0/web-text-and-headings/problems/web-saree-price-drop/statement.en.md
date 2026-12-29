**In `index.html`, put tags around these pieces.** Now a buyer sees `₹1,200 ₹950` and does not know which to pay.

- `<del>`: this is **no longer true**.
- `<ins>`: this came **in its place**.
- `<mark>`: **find this now**, as with a highlighter.
- `<small>`: a **side note**, such as terms of a sale.

A line drawn with CSS is only a look; a screen reader cannot learn from it that a price is old.

| Where | `<del>` | `<ins>` |
|---|---|---|
| Cotton saree | `₹1,200` | `₹950` |
| Chanderi saree | `₹2,800` | `₹2,350` |
| Banarasi saree | `₹6,500` | `₹5,400` |
| Sale ends on | `Sunday` | `Tuesday` |

- `<mark>`: only `Show this page at the counter`
- `<small>`: the whole last line, both sentences together
- The dupatta's price did not change, so `₹700` gets no tag.

Keep the `₹` inside the tag. All words stay.

```html
<p>Tea: <del>₹10</del> <ins>₹12</ins>. <mark>Pay before you sit.</mark></p>
<p><small>No tea after 7 pm.</small></p>
```
