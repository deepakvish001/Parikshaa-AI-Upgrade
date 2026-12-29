**In `index.html`, give every train its `class`.** The colours are ready in `style.css`.

An attribute is extra information about an element, written inside its **opening** tag as `name="value"`, with a space before it:

```html
<p class="full" title="Opens again at 5">Counter 2</p>
```

- `class` puts the element in a group that the styles colour.
- `title` adds a short note; this board prints it under the row.

| Train | Value of `class` |
|---|---|
| 06:15 | `on-time` |
| 06:40 | `late` |
| 07:05 | `cancelled` |
| 07:30 | `on-time` |
| 08:10 | `late` |

The first train is done. Write the values exactly: small letters, and a hyphen in `on-time`.

**Give the 06:40 train a second attribute:** `title` with the value `Signal repair near Betul`. No other train gets a `title`.

Keep the words, the order and the closing tags `</p>`. For example, when the 07:05 train is right, its row turns red and the word "Cancelled" appears at its end.
