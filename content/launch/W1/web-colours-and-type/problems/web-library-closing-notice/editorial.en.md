## The idea

Nobody reads a notice from the first word to the last. The eye looks for the biggest thing, then for the next one. Size, weight, space and side tell it where to go. The words here do not change at all; **only their order of importance becomes visible**.

## Step by step

**1. The title is the loudest.** Big, heavy and in the middle:

```css
.title {
  font-size: 40px;
  font-weight: 800;
  line-height: 1.1;
  text-align: center;
}
```

Weight is a number from 100 to 900; 400 is normal and 700 is what `bold` means. Large letters need little extra space between lines, so 1.1 is enough. With more, the title would fall apart into separate lines.

**2. The body is calm.** Small text is read line after line, and the eye must find the start of the next one. More space (1.6) and a straight left edge help it:

```css
.body {
  font-size: 20px;
  line-height: 1.6;
  text-align: left;
}
```

**3. Why 1.6 has no unit.** Line height is passed down to the elements inside. A plain number is passed down **as the number**, and each element multiplies it by its own size: 32 px for the text and 48 px for the bigger opening hours. With `1.6em` the browser works it out once, on `.body`, and passes down the finished 32 px. The opening hours are 30 px high themselves, so on a phone their two lines are squeezed together.

**4. The sign-off.** `text-align: right` moves the words inside their box, so both lines end at the same edge, like a signature on paper.

## Common mistakes

- **A unit on the line height.** `1.6em`, `160%` and `32px` all look right until a child has another size. Write the number alone.
- **Everything in the centre.** Fine for one short title. In a paragraph each line then starts somewhere else, and reading becomes tiring.
- **`bold` for the title.** It means 700, not the 800 asked for here. If a font has no 800, the browser takes the nearest one it has.
- **Moving the sign-off with a margin.** The box goes to the right, but the shorter line inside it still starts at the left. `text-align` is what moves words.

## The whole solution

[[code-tabs]]
