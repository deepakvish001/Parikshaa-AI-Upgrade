Passengers cannot see from this station board which train is late. The colours are ready in `style.css`, but the board does not know which row gets which colour. An **attribute** tells it.

An attribute is extra information about one element, written inside its **opening** tag. The shape is `name="value"`, with a space before it:

```html
<p class="full" title="Opens again at 5">Counter 2</p>
```

- `class` puts the element in a group. The styles colour each group.
- `title` adds a short extra note. This board prints it under the row.

**In `index.html`, give every train its `class`:**

| Train | Value of `class` |
|---|---|
| 06:15 | `on-time` |
| 06:40 | `late` |
| 07:05 | `cancelled` |
| 07:30 | `on-time` |
| 08:10 | `late` |

The first train is done already. Write the values exactly like this: small letters, and a hyphen in `on-time`.

**Give the 06:40 train a second attribute too:** `title` with the value `Signal repair near Betul`. No other train gets a `title`.

Keep the words, the order and the closing tags `</p>` as they are.

For example, when the 07:05 train is right, its row turns red and the word "Cancelled" appears at its end.
