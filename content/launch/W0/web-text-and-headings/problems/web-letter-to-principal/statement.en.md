Farida typed a letter to her principal. The address runs along in one line. The message has gaps, but it is really one long paragraph.

A new line and a new paragraph are two different things:

- `<br>` starts a new line **inside** one paragraph. Use it where the lines belong together: an address, a poem. It holds no text, so it has **no closing tag**.
- `<p>` holds one thought. For a new thought, close the paragraph and open a new `<p>`. The space between two paragraphs comes by itself.

**Do two jobs in `index.html`:**

1. Keep the address as **one** `<p class="address">`. Put one `<br>` after each of its first four lines, and none after the last line.
2. In the `<div class="message">` (a `<div>` is only a box), make **three** `<p>`. They start at `My name is`, `From 13 July` and `Please let`. Delete every `<br>` in this box.

No `<br>` stands between two paragraphs. All the words stay. The closing at the end is already right.

Example, two lines of a poem and then a new thought:

```html
<p>
  Rain on the roof,<br>
  tea on the stove.
</p>
<p>I wrote this in July.</p>
```
