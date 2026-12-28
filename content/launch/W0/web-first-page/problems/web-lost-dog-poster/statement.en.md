Farida's dog Moti is lost. She made a poster, but the red heading spreads over the whole text, and the yellow mark does not stop. **Repair the three broken places in `index.html`.**

A new tag first: `<strong>` marks the important words **inside** a line. This page shows them in yellow.

Tags are like boxes in boxes. A small box that you put into a big box must be shut before the big one is shut:

```html
<p>Bring your <strong>school bag</strong> today.</p>
<p>The gate shuts at <strong>8 sharp</strong></p>
```

So the tag you opened **last** is closed **first**. Repair these:

- The `<h1>` is never closed. It should hold only `Lost: Moti`.
- In the first paragraph `<strong>` is never closed. It should hold only `red collar`.
- In the last paragraph `</strong>` and `</p>` are in the wrong order. The strong part is `Gupta Medical Store`.

The other two paragraphs are right already; leave them. Do not change any words.

The browser tries to guess what a broken file means, and says nothing. The last mistake cannot even be seen on the page, so read the file, not only the picture.

At the end, only the name is on red, and three short parts are yellow. For example, `Reward: 500 rupees` is one of them.
