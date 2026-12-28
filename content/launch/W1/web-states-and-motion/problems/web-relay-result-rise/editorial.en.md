## The idea

A transition needs a change from one state to another. An **animation** carries its own pictures: `@keyframes` says how it begins and how it ends, and a rule says who plays it, for how long and when. So one movement serves three bars, and only the waiting differs.

## Step by step

**1. The movement, once.** The stage cuts off what is below its floor, so `translateY(100%)`, the bar's own height, puts it out of sight:

```css
@keyframes rise {
  from { opacity: 0; transform: translateY(100%); }
  to { opacity: 1; transform: none; }
}
```

**2. At rest and playing.** Without `shown` the bar is unseen. With it, the animation starts, each time the class comes back:

```css
.bar { opacity: 0; }
.shown .bar { animation: rise .6s ease-out both; }
```

**3. The delays.** `1.5s` for `.second` and `3s` for `.first`. They must come after the short `animation`, or weigh more, because the short form sets the delay back to `0s`.

**4. The word `both`.** An animation rules only while it plays. **Fill** stretches it: `backwards` holds the first picture during the delay, `forwards` holds the last one after the end, and `both` does the two. Here `opacity: 0` in `.bar` already covers the waiting, but `forwards` alone would leave you trusting that line.

## Common mistakes

- **No fill.** The bar rises beautifully, and after `0.6s` it is gone, because `.bar` still says `opacity: 0`.
- **`opacity: 1` in `.shown .bar` without `backwards`.** Now the bars stay, but the winner is seen for three seconds before the announcement.
- **Animating `height`.** The browser lays out the page again in every frame, and the words in the bar are squeezed.
- **Three keyframes with three names.** The next change then has to be made three times.

## The whole solution

[[code-tabs]]
