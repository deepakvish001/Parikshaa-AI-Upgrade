## The idea

The sizes were right from the start. The **kind of box** was wrong. A link is inline, made to flow inside a sentence, and an inline box does not take orders about its width and height. For each part ask two questions: should it stand in a line with others, and must its size count?

## Step by step

**1. A station: in the line, and its size counts.** That is `inline-block`:

```css
.chip {
  display: inline-block;
  padding: 10px 16px;
}
```

The text line is 24 pixels high. With 10 above and 10 below it makes 44, about the size a thumb hits without trouble. Now the line grows to hold the whole box, so two lines of stations no longer lie on each other.

**2. A gate: a row of its own.** A `block` is as wide as its parent. The link fills the row, and a tap on the empty part at the right works too.

**3. The platform number: a word with a fixed size.** With `inline-block` it stays in the sentence, and `width` and `height` are obeyed. One digit or two, the box is the same.

**4. The help links: leave them.** A link inside a sentence should break at the end of a line like any other words. That is what `inline` is good at.

## Common mistakes

- **More padding on an inline link.** The colour grows, the room does not. The paint lies over the lines above and below.
- **`block` for everything.** Each station gets its own row, and the platform number tears its sentence into three parts.
- **One rule for every `a`.** It also changes links you were not thinking of. An `inline-block` link in a text cannot flow on: if it does not fit, the whole box jumps to the next line.
- **Size by padding.** Padding is added to the text, so 12 makes a wider box than 2.

## The whole solution

[[code-tabs]]
