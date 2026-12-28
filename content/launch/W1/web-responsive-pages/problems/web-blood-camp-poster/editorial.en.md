## The idea

Write the phone page first, with no media query at all. Then let **one** query add what a wide screen has room for. With one query there is one edge, so nothing can overlap and nothing can fall between.

## Step by step

**1. The phone page.** A grid with no columns given puts its parts one below the other. The map is switched off here, and the call line needs no rule, because it is seen anyway:

```css
.camp {
  display: grid;
  gap: 20px;
}

.map-panel {
  display: none;
}
```

`display: none` takes the element out of the layout, so the space goes too.

**2. The wide page.** `min-width: 720px` means "720 or more". All three changes stand in the same place:

```css
@media (min-width: 720px) {
  .camp {
    grid-template-columns: minmax(0, 1fr) 260px;
  }
  .map-panel {
    display: block;
  }
  .call-strip {
    display: none;
  }
}
```

**3. The order matters.** A media query does not make a rule stronger. When two rules have equal weight, the later one wins. So the phone rules come first and the query comes after them.

## Common mistakes

- **`max-width: 720px` beside `min-width: 720px`.** Both include 720 itself. At that one width the map is off and the call line is off as well, and a visitor finds no number.
- **`visibility: hidden`.** Nothing is seen, but its place stays: a yellow line turns into an empty hole.
- **The phone rules below the query.** Then `.map-panel { display: none; }` wins on the laptop too.
- **An edge from another project**, such as 1024 px. A tablet then gets the phone page.

## Another way to write it

Newer browsers also read ranges, and these two say plainly who owns the edge:

```css
@media (width < 720px) { }
@media (width >= 720px) { }
```

They are better than `max-width: 719px` beside `min-width: 720px`. With browser zoom a page can be 719.5 px wide, and then neither of the old pair is true.

One line in the HTML makes all this work on a real phone: `<meta name="viewport" content="width=device-width, initial-scale=1">`. Without it a phone pretends to be about 980 px wide, shows the wide page and shrinks it.

## The whole solution

[[code-tabs]]
