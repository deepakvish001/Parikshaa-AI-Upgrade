## The idea

The cards already hold the right colours and fonts. So the answer copies no value at all. It only says, property by property, **where the value should come from**: the parent, or CSS's own starting point.

## Step by step

**1. Links and buttons ask the parent.** Text colour flows down, yet a link does not show it, because `a { color: … }` in the kit speaks to the link directly. A direct rule always beats a value that flows down. `inherit` is a direct rule too, and it says "use what my parent has":

```css
.recipe a { color: inherit; }
.recipe button { color: inherit; font: inherit; }
```

`font` is a shorthand, so one line brings family and size together. Three cards with three inks need no extra rule.

**2. The place line refuses the parent.** No rule touches `.place`; its slant and spacing flow down from `.head`. `initial` stops that. For these three properties it means `normal`, `normal` and `none`.

**3. The quote needs both.** Its colour and font should come from the parent, its border, padding and background should vanish. `unset` picks the right one for each property:

```css
.words {
  padding: unset;
  border: unset;
  font-family: unset;
  color: unset;
  background-color: unset;
}
```

## Common mistakes

- **Copying the colour.** `rgb(122, 30, 22)` is right in Nani's card and wrong in every other.
- **`inherit` for the border.** Borders do not flow down by nature, but `inherit` forces them to. The quote then gets a second dashed box, copied from `.method`.
- **`unset` on `.place`.** Slant, spacing and capitals are properties that flow down, so `unset` means `inherit` here and nothing changes.
- **`all: unset` on the quote.** It clears everything, also `display` and `margin`. The quote stops being a block and its gap is gone.

## The whole solution

[[code-tabs]]
