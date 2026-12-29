**In `index.html`, turn the hand-typed lines into two real lists.**

- `<ul>`: order does **not** matter. The browser draws a dot before each item.
- `<ol>`: order **does** matter. The browser counts 1, 2, 3 by itself.
- `<li>`: one item, inside a `<ul>` or `<ol>`.

```html
<ul>
  <li>Rice</li>
  <li>Dal</li>
</ul>
```

- Under the heading `Pack this bag`: one `<ul>` with the five things.
- Under the heading `On Sunday morning`: one `<ol>` with the four steps, in the same order.

Rules:

- Take the typed `-`, `1.`, `2.`, `3.` and `4.` away. The words stay: `- Torch` becomes an item with only `Torch`.
- Directly inside `<ul>` and `<ol>` put only `<li>`. The headings and small notes stay above the lists.
- The old lines are gone, so each thing is on the page once.

Example: the first step was `1. Meet at the college gate`. Now the `<li>` holds `Meet at the college gate`, and the browser draws the `1.`.
