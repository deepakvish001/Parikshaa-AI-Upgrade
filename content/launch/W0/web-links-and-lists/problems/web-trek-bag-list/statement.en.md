The trekking club typed a dash or a number before each line by hand. Add a line in the middle, and every number after it must be typed again. HTML can do this work.

- `<ul>` is a list where the order does **not** matter. The browser draws a dot before each item.
- `<ol>` is a list where the order **does** matter. The browser counts 1, 2, 3 by itself.
- `<li>` is one item. It goes inside a `<ul>` or an `<ol>`.

A list of two things to cook:

```html
<ul>
  <li>Rice</li>
  <li>Dal</li>
</ul>
```

**In `index.html`, turn the typed lines into two real lists:**

- Under the heading `Pack this bag`: one `<ul>` with the five things.
- Under the heading `On Sunday morning`: one `<ol>` with the four steps, in the same order.

Rules:

- Take the typed `-`, `1.`, `2.`, `3.` and `4.` away. The words stay the same: `- Torch` becomes an item with only `Torch`.
- Directly inside `<ul>` and `<ol>` put only `<li>`. The headings and the small notes stay above the lists.
- The old lines are gone, so each thing is on the page once.

Example: the first step was `1. Meet at the college gate`. Now the `<li>` holds `Meet at the college gate`, and the browser draws the `1.` before it.
