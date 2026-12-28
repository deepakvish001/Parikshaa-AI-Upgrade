## The idea

Everything here belongs to one thing, the rule card. So the styles can live in one block, and inside it `&` stands for "this card". One small space then changes the meaning: **with it you look inside the card, without it you look at the card itself**.

## Step by step

**1. A plain selector inside means "inside the card".** `h2` in the block works as `.rules h2`, so no other heading of the page is touched.

**2. The same class, two places.** The word `star` sits on some cards and also on some lines:

```css
.rules {
  &.star { background-color: rgb(255, 243, 209); }
  & .star { color: rgb(133, 72, 0); }
}
```

The browser reads the first as `.rules.star`: one element with both classes. It reads the second as `.rules .star`: a starred thing somewhere within a card. The `&` of the second may be left out; the `&` of the first may not.

**3. States nest too.** `button:focus` works inside the block as it does outside. The class `read` is put on the card, but the heading changes, so both ideas join: `&.read h2` is "a heading inside a card that is read".

**4. The read heading wins.** `h2` in the block weighs one class and one tag. `&.read h2` weighs two classes and one tag, so it wins, in any order.

## Common mistakes

- **`& .star` for the card.** It never means the card. The starred lines get the yellow background and the card stays white.
- **`&.star` for the lines.** Now the whole starred card is brown and bold, and starred lines in other cards stay plain.
- **A rule that leaves the block.** `.star` written outside also reaches the "starred rule" in the page's intro, brown on dark blue.
- **Nesting very deep.** Each level ties the style harder to the HTML. One or two levels are enough.

## The whole solution

[[code-tabs]]
