## The idea

An answer that opens under its question looks like a job for JavaScript. The browser can already do it. `<details>` is a box that opens and closes, and `<summary>` is the line that is always seen. Click, Enter, Space and the words "expanded" or "collapsed" for a screen reader all come with it.

## Step by step

**1. One box for each question.** The `<summary>` comes first. Everything after it, up to `</details>`, is the answer:

```html
<details>
  <summary>What should I bring?</summary>
  <ul>
    <li>Your ticket or its PNR number</li>
    …
  </ul>
</details>
```

An answer may hold a paragraph, a list, a table or a picture.

**2. Open the first one.** The attribute `open` says that the box starts open:

```html
<details open>
```

It is a **boolean attribute**: being there means yes, and being absent means no. The browser adds it and takes it away itself when someone clicks.

**3. Ask what may be hidden.** A closed answer is a good place for the price. It is a bad place for "Call 139 now". Someone who has lost a child will not open four boxes to look for help. So the red line stands after the last `</details>`.

## Common mistakes

- **`open="false"`.** The attribute is there, so the box is open. To start closed, leave the word out.
- **Only the question inside the box.** The `<details>` closes too early, there is nothing left to open, and the answers stay on the page.
- **The same `name` on all four.** The browser then keeps only one of them open. That can be useful, but here people want to read two answers together.
- **The urgent line inside the last box.** On your screen it looks right while the box is open. Close all boxes once to test it.

## The whole solution

[[code-tabs]]
