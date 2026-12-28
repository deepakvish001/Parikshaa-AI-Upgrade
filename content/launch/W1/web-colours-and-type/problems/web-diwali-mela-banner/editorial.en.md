## The idea

For any background picture there are three questions: **how big is it, where does it stand, and how many times is it there?** The large scene and the small garland answer them in opposite ways. The shade in between is a picture too, one that the browser draws.

## Step by step

**1. The scene fills the box.**

```css
.banner {
  background-image: url("mela.svg");
  background-repeat: no-repeat;
  background-position: center bottom;
  background-size: cover;
}
```

`cover` makes the picture bigger or smaller, in its own shape, until no part of the box is empty. The box nearly always has another shape than the picture, so something is cut off. `background-position` decides what. `bottom` holds the lamps in view, and the sky pays the price.

**2. The shade makes the words readable.** White words on a bright sky are hard to read. We darken only the part behind them:

```css
.shade {
  background-image: linear-gradient(to bottom, rgb(24 10 48 / 90%), rgb(24 10 48 / 0%));
}
```

Both ends are the same colour. Only the see-through part changes, so the dark fades away softly and the lamps stay bright.

**3. The garland is a tile.** Here the picture must stay small and repeat:

```css
.programme {
  background-image: url("toran.svg");
  background-repeat: repeat-x;
  background-size: 48px 48px;
}
```

`repeat-x` repeats across only. Without it the leaves would also hang behind the programme.

## Could one box do it all?

Yes. A background may have several layers with commas between them, and **the first one lies on top**. `linear-gradient(…), url("mela.svg")` on `.banner` would look the same. If the picture comes first, it hides the gradient.

## Common mistakes

- **`background-size: 100% 100%`.** It fills the box, but the giant wheel turns into an egg.
- **`center` alone.** On a wide screen the picture is cut at the top and at the bottom, and the lamps go.
- **The `background` shorthand after a colour.** It sets every part of the background. What you do not name goes back to its first value, so the given colour is gone. While the picture loads, white words stand on a pale page. Name the colour in the shorthand, or write the single properties.
- **The gradient the wrong way.** `to bottom` names the side where it ends.

## The whole solution

[[code-tabs]]
