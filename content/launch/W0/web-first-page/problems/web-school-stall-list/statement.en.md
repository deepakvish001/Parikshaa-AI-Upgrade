**Repair both boxes in `index.html`** so that the lines break where they should. The browser turns every Enter and every row of spaces in a file into **one** space; only tags make new lines.

```html
<p>
  Lunch      is
  at 1.
</p>
<p>Bring water.</p>
```

This shows two lines: "Lunch is at 1." and "Bring water."

- **The list.** Give each of the four things its own `<p>`. Write a dash, with one space on each side, before the price:
  - `Bhel puri - 20 rupees`
  - `Lemon water - 10 rupees`
  - `Sweet corn - 25 rupees`
  - `Paper windmill - 15 rupees`
- **The yellow box.** One sentence was cut into three paragraphs. Make it **one** `<p>` again. It may stay on three lines in the file.

No paragraph may be empty, so do not leave the old `<p>` round the new ones. Use only `<p>` here. Leave the heading and the lines with `<div`; a `<div>` is a plain box.

At the end the list shows four white strips. The first is `Bhel puri - 20 rupees`, and `Lemon water - 10 rupees` is under it.
