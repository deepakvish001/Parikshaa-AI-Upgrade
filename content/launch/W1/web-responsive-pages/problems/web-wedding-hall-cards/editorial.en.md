## The idea

A media query asks one thing: how wide is the screen? Here that is the wrong question. On a tablet the side part is wide, on a bigger laptop it is narrow. So the card must ask about **the box it stands in**. A box that can be asked is called a container, and the question is a container query.

## Step by step

**1. Say who can be asked.**

```css
.place {
  container-type: inline-size;
}
```

`inline-size` is the width in our writing direction. From now on, everything inside `.place` can ask how wide it is.

**2. Ask it.** `min-width: 420px` means 420 or more, as in a media query:

```css
@container (min-width: 420px) {
  .hall {
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr);
  }
  .hall-photo { height: 100%; }
  .hall-name { font-size: 24px; }
}
```

The picture and the text are the two children of `.hall`, so they become two columns. `height: 100%` takes the place of the given `160px`, and the picture grows to the height of its row. `object-fit: cover` was already there, so nothing is squeezed.

There is no line for the side part and none for "Equal parts". Each card looks at its own place.

## Why the card cannot ask about itself

Suppose a card could say "when I am wide, make me narrow". Then it is narrow, so the rule stops, so it is wide again. There is no end to it. That is why `@container` always looks **up**, at the nearest container among the parents. The question goes to `.place`, the answer changes `.hall`.

## What it costs

For the same reason a container with `inline-size` may not take its width from its content. A normal block gets its width from outside, so nothing changes. But a container which shrinks to its content, such as a `float` or a flex item without a width, falls to 0 px. Put it on a plain wrapper.

Inside a container there are also units: `1cqi` is 1% of its width, so `font-size: clamp(20px, 5cqi, 24px)` grows smoothly.

## Common mistakes

- **`@media (min-width: 420px)`.** On a laptop the side cards lie too, and the text has only 120 px left.
- **`container-type` on `.hall`.** The rule for `.hall` then looks for a container above it and finds none, so the card never lies.
- **`container-type: size`.** This one shuts off the height too. Each place becomes 0 px high and the cards cover each other.
- **`width > 420px`.** It leaves out 420 itself. Write `width >= 420px` or `min-width: 420px`.

## The whole solution

[[code-tabs]]
