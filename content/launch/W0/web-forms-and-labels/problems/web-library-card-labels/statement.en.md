Neem Tree Library makes a card for every reader in the village. The form looks fine, but tap on the words `Full name`: nothing happens. They are only bold text, and the third field has only a grey hint that goes away when you type.

**In `index.html`, give each of the three fields its own `<label>`.**

| Label text | The field's `id` |
|---|---|
| `Full name` | `reader` |
| `Village` | `home` |
| `Phone number` | `call` |

Rules:

- The label's text is exactly the text in the table.
- Each label is joined to its own field, so that a click on the words puts the cursor in that field.
- The label takes the place of the old words. The bold text goes, and so does the `placeholder`: each of the three texts is on the page once.
- The fields are ready. Keep their `id`, `name` and order.

`style.css` is ready and cannot be changed.

Example: a reader taps on `Village`. The cursor starts to blink in the second field, and that row changes colour. A screen reader that comes to this field says "Village", so the reader knows what to type.
