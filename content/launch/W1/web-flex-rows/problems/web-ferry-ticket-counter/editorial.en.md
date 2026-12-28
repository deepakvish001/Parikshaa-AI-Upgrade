## The idea

A page has two orders. The eye follows the places on the screen. The keyboard and the screen reader follow the **HTML**. The `order` property changes only the first one. So the HTML must already be in a good reading order, and `order` is left for things where a different place harms nobody.

## Step by step

**1. Put the HTML right.** Write each group as you would read it aloud:

```html
<div class="booking">
  <div class="times" role="group" aria-label="Boat time">…</div>
  <div class="tickets" role="group" aria-label="Tickets">…</div>
  <button class="buy" type="button">Buy for ₹30</button>
</div>
```

Do the same inside `.times` and `.tickets`, and put `.trip-name` before the picture: a heading says what the picture belongs to.

**2. Delete the old rules.** All nine `order` rules were a cover over the wrong HTML. Items without `order` stand as they are written.

**3. Use `order` once.** On a wide screen the picture comes first:

```css
@media (min-width: 800px) {
  .trip-picture { order: -1; }
}
```

Every item has the order `0`, so `-1` alone is enough to be first. A picture takes no focus, so Tab does not notice.

## Common mistakes

- **`tabindex="1"`, `"2"`, `"3"`.** Positive numbers jump ahead of the whole page, also of the link in the header, and every new button means counting again.
- **`order: -1` without the media query.** Then the picture is above the heading on a phone too.
- **Moving the picture first in the HTML** and the heading up with `order`. It looks the same, but a screen reader now speaks of a ferry before it says which trip this is.
- **Testing by eye only.** Put the mouse away and press Tab from top to bottom. It takes ten seconds.

## The whole solution

[[code-tabs]]
