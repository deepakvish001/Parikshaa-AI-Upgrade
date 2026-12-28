## The idea

What a finger hits is the **box** of the button, not the drawing in it. So the drawing can stay small and calm, while the box around it grows. A thumb covers roughly a centimetre of glass; 44 px is a good size for it.

## Step by step

**1. Give the box a smallest size.** `min-width` and `min-height` are a promise: never less than this, more if the content needs it.

```css
.icon-btn,
.pages a {
  min-width: 44px;
  min-height: 44px;
}
```

**2. Make the links listen.** The buttons grow, the links do not. A link is an inline element, and inline elements ignore width and height, the smallest ones too. As a grid it is a real box, and the same two lines bring the icon to the middle:

```css
.icon-btn,
.pages a {
  display: grid;
  place-items: center;
}
```

**3. Keep them apart.** A thumb that misses should land on nothing, not on "remove":

```css
.controls,
.pages ul {
  gap: 8px;
}
```

**4. Count for the smallest phone.** Five links and four spaces: 5 × 44 + 4 × 8 = 252 px. There are 288 px at a width of 320 px, so the row fits.

You can also grow the box from inside. For the buttons, `padding: 13px` with a border of 1 px and an icon of 16 px makes 13 + 13 + 2 + 16 = 44 px.

## Common mistakes

- **A bigger icon.** The box grows, but the page now shouts, and every icon looks heavier than the food's name.
- **Only `min-height` on a link.** Nothing happens until the link is no longer inline.
- **The box grows, the icon stays in the corner.** The user aims at the drawing, which is now at the edge of the target.
- **56 px for everything.** Nice on a big phone. At 320 px the five links need 312 px, and the page scrolls sideways.

## How big is big enough?

WCAG 2.2 asks for 24 by 24 px at level AA, with some exceptions, for example for smaller targets with enough space around them. Its stricter level AAA asks for 44 by 44 px. Apple also advises 44 points and Google 48 dp. Take 24 px as the floor and 44 px as the aim.

If a dense table for the office must stay small with a mouse, the large size can come only for fingers:

```css
@media (pointer: coarse) {
  .icon-btn { min-height: 44px; }
}
```

`coarse` means that the main pointer is not exact, as on a phone. On a page like this one, large targets help the mouse too, so no query is needed.

## The whole solution

[[code-tabs]]
