## The idea

Nobody wrote a wrong number. The question is what the number means. By default `width` measures only the space for the words, and the browser adds the rest. The library measures the whole card, edge to edge. So we change the **way of counting**, not the numbers.

## Step by step

**1. See where the extra comes from.** For the student's card:

| Part | Width |
|---|---|
| content | 280 |
| padding, left and right | 16 + 16 |
| border, left and right | 2 + 2 |
| together | 316 |

The teacher has more padding and a thicker border, so that card grows to 340. One `width`, but three results.

**2. Count from border to border.**

```css
.card {
  width: 280px;
  box-sizing: border-box;
}
```

Now 280 is the total. The browser subtracts the padding and the border itself: the student's words get 244, the teacher's 220. The guest card, with 40 of padding and a border of 10, gets 180, and nobody had to work it out.

**3. The fields.** `100%` is the full width of the form, and the padding came on top of it. The same line repairs that:

```css
.field {
  width: 100%;
  box-sizing: border-box;
}
```

## Common mistakes

- **Subtracting by hand.** `width: 244px` is right for one kind of card, until someone changes the padding.
- **Setting it on the parent.** `box-sizing` is not inherited. On `.cards` it does nothing for the cards inside.
- **Forgetting the default.** An `<input>` for text also starts as `content-box`.

Many projects write `* { box-sizing: border-box; }` once at the top, so that every width on the page counts this way. That is a right answer here too.

## The whole solution

[[code-tabs]]
