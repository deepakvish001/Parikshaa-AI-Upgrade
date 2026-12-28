## The idea

Cutting a text with dots is easy. The hard part is one level higher: the box around the text refuses to become narrower than its content. A flex item has a hidden rule, `min-width: auto`, which means "never smaller than my longest piece that cannot break". A long number on one line is one such piece, so the item stays wide and pushes the button out.

## Step by step

**1. The row, with a middle that grows.**

```css
.parcel { display: flex; align-items: center; gap: 12px; }
.parcel-text { flex: 1; }
```

**2. Dots for the texts.** These three lines work only together: stay on one line, hide what sticks out, and mark the cut:

```css
.who, .track {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

Still no dots! The text's parent has grown with it, so nothing sticks out and there is nothing to cut.

**3. Allow the middle to be small.**

```css
.parcel-text { min-width: 0; }
```

Now the item takes exactly the room that is left, and the text inside is cut there. The icon and the button need no rule of their own: `flex: 1` starts the middle from 0, so the row is never too full and nobody has to shrink.

## Common mistakes

- **`min-width: 0` on `.track`.** The one that refuses is the flex item, the direct child of the row. Put it there.
- **`overflow: hidden` on the page.** The sideways scroll is gone, but so is the button.
- **A `max-width` in pixels.** It suits one phone. A smaller one still scrolls, and a laptop cuts a text that has plenty of room.
- **`flex: 1 1 auto` for the text.** The row begins too full, and the icon is squeezed as well.

## The whole solution

[[code-tabs]]
