## The idea

There are two kinds of empty space around words, and the border decides which is which. Space **inside** the line is `padding`. Space **outside** the line is `margin`. Once you ask "inside or outside?", the choice makes itself.

## Step by step

**1. Room for the words.** The words touch the edge of the cream paper. More paper is needed around them, so the space must be inside:

```css
.label {
  padding: 16px;
}
```

The background of a box also covers its padding. That is why the paper grows with it.

**2. The red line.** `border` is a short form: thickness, kind of line and colour in one go.

```css
border: 4px solid rgb(178, 38, 30);
```

It is drawn just outside the padding.

**3. Room between label and tin.** Now steel must show around the line. Margin has no background of its own, so whatever stands behind the box can be seen there:

```css
margin: 20px;
```

The order of the three lines in the rule does not matter. The browser always builds the box from the inside out.

## Common mistakes

- **Swapping the two.** With `margin` for the inner space, the words still touch the line. A background colour shows at once which one you have.
- **No kind of line.** `border: 4px red` draws nothing, because the line style is `none` until you give one.
- **Padding on the words.** `.label p` puts space around every single line of text. The space belongs to the label, once.
- **`border: 4px, solid, red`.** Commas make the whole line invalid, and the browser skips it. Only spaces go here.

## The whole solution

[[code-tabs]]
