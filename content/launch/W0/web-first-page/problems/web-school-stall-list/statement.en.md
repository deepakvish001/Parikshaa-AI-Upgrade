Class 7B typed a neat list for its fair stall, with many spaces to push the prices into a column. On the page the neat list is gone.

The reason: the browser turns every Enter and every row of spaces in the file into **one** space.

```html
<p>
  Lunch      is
  at 1.
</p>
<p>Bring water.</p>
```

The page shows two lines: "Lunch is at 1." and "Bring water." Only the tags made them.

**Repair both boxes in `index.html`:**

- **The list.** Give each of the four things its own `<p>`. Spaces cannot make a column, so write a dash, with one space on each side, before the price:
  - `Bhel puri - 20 rupees`
  - `Lemon water - 10 rupees`
  - `Sweet corn - 25 rupees`
  - `Paper windmill - 15 rupees`
- **The yellow box.** One sentence was cut into three paragraphs. Make it **one** `<p>` again. You may leave it on three lines in the file; the page does not mind.

No paragraph may be empty, so do not leave the old `<p>` round the new ones. Use only `<p>` here. Leave the heading and the lines with `<div`; a `<div>` is just a plain box.

At the end the list shows four white strips. The first is `Bhel puri - 20 rupees`, and `Lemon water - 10 rupees` is under it.
