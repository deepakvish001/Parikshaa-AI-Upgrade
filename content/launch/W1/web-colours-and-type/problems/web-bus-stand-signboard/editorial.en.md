## The idea

What is typed and how it looks are two different things. The HTML keeps `Satara`, which search, screen readers and other pages can use. **The capitals and the wide spacing belong to this board only**, so they are written in its CSS.

## Step by step

**1. A list of fonts, not one font.** You do not know which fonts a computer has. So you name your wish first, then a good replacement, and at the end a family that always exists:

```css
.stand,
.place {
  font-family: "Highway Gothic", "Arial Narrow", Arial, sans-serif;
}
```

The browser reads from the left and takes the first font it finds, letter by letter. A name with a space goes in quotes. `sans-serif` is not the name of a font but a word of CSS, so it must stand without quotes.

**2. Capitals by style.** `text-transform: uppercase` changes only what is drawn:

```css
.place {
  letter-spacing: 3px;
  text-transform: uppercase;
}
```

Capitals are all equally high and form a solid block. A little space between them makes the name readable from across the road.

**3. The child that wants none of it.** `.via` stands inside `.place`. The font, the case and the spacing are all passed down to it. The font is welcome. The other two must be switched off, each with its own word:

```css
.via {
  letter-spacing: normal;
  text-transform: none;
}
```

The space is added after every letter, also after the last one. That is why a centred title with wide letters seems to stand a few pixels too far left.

## Common mistakes

- **One pair of quotes around the whole list.** Then the browser looks for a single font with that very long name, finds none, and takes its default.
- **Only the case put back.** `.via` looks almost right, but its small letters are still pulled apart by the 3px from `.place`. When a child must be ordinary, go through everything it inherits.
- **Everything on `.board`.** It saves lines, but the times and the line about passes change too. Give a style to the parts that need it.
- **Typing the capitals in the HTML.** Now every other page shouts as well, and some screen readers spell such words letter by letter.

## The whole solution

[[code-tabs]]
