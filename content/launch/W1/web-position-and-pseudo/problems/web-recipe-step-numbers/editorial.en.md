## The idea

A CSS counter is a number that the browser carries while it walks down the page. You say where it starts, where it goes up, and where it is shown. The HTML stays free of numbers, so a new step in the middle numbers the rest again by itself.

## Step by step

**1. Start and count.** The list comes once in each part, so it sets the counter back to 0. Each step adds 1:

```css
.steps { counter-reset: step; }
.step { counter-increment: step; }
```

**2. Show it.** `content` can join counters and texts, one after the other:

```css
.step::before {
  content: counter(part) "." counter(step);
}
```

`part` was counted by the section around the list. Its value can be read by everything inside.

**3. The minutes.** `attr()` reads an attribute of the element that the pseudo-element belongs to:

```css
.step[data-min]::after {
  content: attr(data-min) " min";
}
```

The selector `[data-min]` matters. Without `content` a pseudo-element is not made at all, so a step with no minutes gets no label.

## Common mistakes

- **The reset on the whole page.** The count runs on, and the second part begins at `2.11`.
- **The reset on the step.** Each step sets the counter to 0 and adds 1, so every step is `1.1`.
- **`::after` on every step.** A missing attribute gives an empty text, and a lonely "min" stays on the page.

One caution: text in `content` cannot be selected or searched like normal text. Use it for labels such as numbers, not for the recipe itself.

## The whole solution

[[code-tabs]]
