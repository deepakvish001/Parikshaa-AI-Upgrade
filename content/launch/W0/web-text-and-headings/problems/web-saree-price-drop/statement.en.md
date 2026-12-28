Kamala changed her price list on Friday. She typed each new price after the old one. Now a buyer sees `₹1,200 ₹950` and does not know which one to pay.

Four tags tell the reader:

- `<del>`: this is **no longer true**.
- `<ins>`: this came **in its place**.
- `<mark>`: **find this now**, as if with a highlighter pen.
- `<small>`: a **side note**, such as the terms of a sale.

Why not only draw a line with CSS? That line is just a look. A screen reader (a program that reads the page aloud) cannot learn from it that the price is old. A tag is part of the page itself.

**In `index.html`, put tags around these pieces:**

| Where | `<del>` | `<ins>` |
|---|---|---|
| Cotton saree | `₹1,200` | `₹950` |
| Chanderi saree | `₹2,800` | `₹2,350` |
| Banarasi saree | `₹6,500` | `₹5,400` |
| Sale ends on | `Sunday` | `Tuesday` |

- `<mark>`: only `Show this page at the counter`
- `<small>`: the whole last line, both sentences together
- The dupatta's price did not change, so `₹700` gets no tag.

Keep the `₹` inside the tag. All the words stay as they are.

Example, from a tea stall:

```html
<p>Tea: <del>₹10</del> <ins>₹12</ins>. <mark>Pay before you sit.</mark></p>
<p><small>No tea after 7 pm.</small></p>
```
