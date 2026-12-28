## The idea

A line is comfortable when it holds about 45 to 75 characters. So the limit belongs to the **letters, not to the screen**. CSS has a unit for that: `1ch` is the width of the digit 0 in the element's own font and size. When the letters grow, `60ch` grows with them.

## Step by step

**1. Limit the column.** `max-width` says "never wider than this". Below the limit a block fills the width that is there, so the phone needs no rule of its own:

```css
.letter {
  max-width: 60ch;
  margin: 0 auto;
}
```

The `auto` margins share the space that is left, so the column stands in the middle.

**2. Leave long text at the left.** This is how text starts by default, so you write nothing for the paragraphs. The eye always comes back to the same place, and finds the next line quickly.

**3. Move only the two short lines.** The date and the title are blocks as wide as the column, and `text-align` moves the words inside them:

```css
.date { text-align: right; }
.letter h1 { text-align: center; }
```

## Which font size counts

`ch` is measured on the element that has the rule. On `.letter` it is 18px text, or 26px after the press. The same `60ch` on the `h1` would be much wider, because its letters are larger. One limit on the parent keeps all parts on the same two edges.

A real line often holds a few more than 60 characters, because many letters are narrower than the 0. That is fine: it is a guide for the eye, not a count.

## Common mistakes

- **A width in pixels.** `600px` looks right at first. After **Bigger text** the column stays, and a line holds clearly fewer characters than before.
- **`width: 60ch`.** This is a fixed width, so on a phone the letter goes past the edge of the screen.
- **`text-align: center` on the letter.** It is inherited by every paragraph, and each line then starts somewhere else.
- **Using `text-align` to centre the column.** It moves words inside a box, never the box itself.

## The whole solution

[[code-tabs]]
