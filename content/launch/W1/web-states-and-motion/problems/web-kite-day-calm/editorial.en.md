## The idea

"Less motion" does not mean "less page". The visitor should get everything the others get, only without things flying about. So there are two questions for each animation: how do I stop it, and **what is left when it has stopped?**

## Step by step

**1. Ask for the wish.** A media query can ask about the visitor as well as about the screen:

```css
@media (prefers-reduced-motion: reduce) {
  .kite, .kite::after, .book, .notice { animation: none; }
}
```

`calm.css` comes after `base.css`, so with equal weight your rules win.

**2. Look at what is left.** Kite, tail and button fall back to their look at rest, and that is fine. The notice at rest has `opacity: 0` and stands outside on the left. Its animation was the only thing that ever showed it. So you give it the animation's last picture:

```css
.notice { opacity: 1; transform: none; }
```

**3. Movement without an animation.** The button hops up by `translate` in a `:hover` rule. Take back the `translate` and leave the colour: a change of colour or opacity makes nobody dizzy.

## Common mistakes

- **`* { animation: none }` and done.** The notice about the wind is gone, for exactly the visitors you wanted to help. And `*` does not reach `::before` and `::after`: the tail goes on wagging.
- **`animation-play-state: paused`.** The kite stops wherever it is, and the notice perhaps halfway in.
- **Forgetting the media query.** Then the page is calm for everybody.

To try it on your own pages, use the setting of your phone or laptop, or the "Rendering" panel in the browser's developer tools.

## The whole solution

[[code-tabs]]
