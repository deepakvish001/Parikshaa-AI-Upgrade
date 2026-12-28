## The idea

A list item has two parts: its content, and a small box in front that the browser makes, with the number or the dot. That box has a name in CSS: `::marker`. So there is no need to build marks. You only style the ones that are there.

## Step by step

**1. The numbers.** Choose the mark, not the item:

```css
.rules li::marker {
  color: var(--ink);
  font-weight: 700;
}
```

The text is not inside `::marker`, so it keeps its colour and its weight.

**2. The cross.** What the mark says is decided by `list-style-type`. It takes known names like `decimal`, and also any text in quotes:

```css
.never { list-style-type: "✕ "; }
```

The space inside the quotes matters: with a text of your own, the browser adds no gap.

**3. Its colour** is set in the same way as for the numbers, with `.never li::marker`.

## Why not build the marks by hand?

Many people write `list-style: none` and put a number in `::before`. Then you must do again what the list did for you: count, begin at 5, and keep the second line away from the mark. The list's own mark has all this for free.

`::marker` takes only a few properties: colour, the font ones, `content` and some more. Padding or a background do nothing there. When you need a round badge behind a number, `::before` is the right tool.

## Common mistakes

- **Colour on the `li`.** The whole rule turns blue and bold.
- **`list-style-position: inside`.** The mark becomes part of the first line, and the second line slides under it.

## The whole solution

[[code-tabs]]
