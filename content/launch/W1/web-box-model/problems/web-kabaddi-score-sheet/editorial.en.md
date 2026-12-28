## The idea

By default a box does not hold back its content. If the content is too big, it simply spills out, and a wide spill makes the **whole page** scroll. The cure is to decide, box by box, where the extra goes.

## Step by step

**1. The table.** Eleven columns cannot be squeezed into a phone. Let the table stay wide and give the scroll to its box:

```css
.table-box {
  overflow-x: auto;
}
```

The box is as wide as the page allows, so the page stays still and only the table moves under the finger.

**2. The raids.** A scroll needs a limit, or there is nothing to scroll. `max-height` is a limit, not a size: two raids take the room of two raids, and twelve stop at 260px.

```css
.raids {
  max-height: 260px;
  overflow-y: auto;
}
```

**3. The shouts.** A line can normally break only at a space or a hyphen. A word with neither runs on. `overflow-wrap: break-word` allows a break inside a word, but only when the word does not fit on a line of its own.

## Common mistakes

- **`hidden` in place of `auto`.** The page looks tidy, but the Total column is gone and nobody can reach it. The same happens with `overflow-x: hidden` on the `body`.
- **`height: 260px`.** Right for the long list, but the short one gets a big empty hole.
- **`word-break: break-all`.** It cuts any word that meets the end of a line, also "pressure".

## Good to know

A box that scrolls must also be reachable by keyboard. That is why the HTML gives these boxes `tabindex="0"` and a name: press Tab, then use the arrow keys.

## The whole solution

[[code-tabs]]
