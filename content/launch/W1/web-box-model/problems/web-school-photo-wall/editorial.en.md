## The idea

A border is part of the box, so it needs room. An outline is only paint on top of the page. For a mark that comes and goes, paint is what you want: nothing has to make place for it.

## Step by step

**1. The shape.** The tiles get their width from the wall, and it changes with the screen. A fixed height fits only one of those widths. So take the height away and give the proportion:

```css
.photo {
  aspect-ratio: 4 / 3;
}
```

Now the browser works out the height from the width, on every screen.

**2. The chosen ring.** `page.js` already writes the state into `aria-pressed`, where a screen reader hears it too. Read the value, not only the name: every tile has the attribute.

**3. The keyboard ring.** It goes on the `.tile`, not on the `.photo`:

```css
.tile:focus-visible {
  outline: 4px solid rgb(20, 48, 130);
  outline-offset: 4px;
}
```

A box has only one outline. With both rings on the same element, one would replace the other. On two elements they can both be seen.

## Common mistakes

- **Keeping the `height`.** If width and height are both fixed, `aspect-ratio` has nothing to decide.
- **`border: 4px`.** With `border-box` the picture inside loses 8px each way. With `content-box` the box grows instead. Something always moves.
- **`:focus`.** It also matches after a mouse click. The browser uses `:focus-visible` when the user needs to see where the focus is.
- **`outline: none`** to look tidy. Then a keyboard user is lost on the wall.

## Good to know

An outline takes no room, so it can also be covered or cut off. Leave space round the box: here the tile's padding and the gaps of the wall do that.

## The whole solution

[[code-tabs]]
