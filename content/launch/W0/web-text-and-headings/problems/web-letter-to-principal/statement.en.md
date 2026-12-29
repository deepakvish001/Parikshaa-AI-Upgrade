**Do two jobs in `index.html`** so the letter breaks correctly.

- `<br>` starts a new line **inside** one paragraph, for lines that belong together: an address, a poem. It has **no closing tag**.
- `<p>` holds one thought. For a new thought, open a new `<p>`; the space between comes by itself.

1. Keep the address as **one** `<p class="address">`. Put one `<br>` after each of its first four lines, and none after the last.
2. In the `<div class="message">` (a `<div>` is only a box), make **three** `<p>`. They start at `My name is`, `From 13 July` and `Please let`. Delete every `<br>` in this box.

No `<br>` stands between two paragraphs. All words stay. The closing at the end is already right.

```html
<p>
  Rain on the roof,<br>
  tea on the stove.
</p>
<p>I wrote this in July.</p>
```
