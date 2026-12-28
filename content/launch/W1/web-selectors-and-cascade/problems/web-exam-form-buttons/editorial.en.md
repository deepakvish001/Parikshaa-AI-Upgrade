## The idea

The kit's selectors hold an id, two classes and a tag. Trying to be heavier than that starts a race nobody wins. Layers end the race: the browser first asks **which layer a rule is in**, and compares selector weight only inside one layer.

## Step by step

**1. Fix the order on the first line.**

```css
@layer kit, base, theme, states;
```

`style.css` is linked first, so these names are met before the other files load theirs. Without this line `theme.css` is met before `base.css`, and the plain base would beat the theme.

**2. Put the kit in its layer.** Wrap the pasted rules in `@layer kit { … }` and change nothing in them. Its id is now worth nothing against a plain `button` in a later layer. Capital letters still show, because no later layer speaks about them.

**3. Write the states in the last layer.** Light selectors are enough:

```css
@layer states {
  button[aria-pressed="true"] { … }
  button:disabled { … }
  button:focus-visible { … }
}
```

Pressed and disabled weigh the same, so inside the layer the later one wins. Disabled comes second, and a finished paper looks finished.

**4. The ring is for the keyboard.** `:focus-visible` matches when the browser thinks the user needs to see the focus. For a button that is the keyboard, not a mouse click.

## Common mistakes

- **The kit left outside.** A rule in no layer beats every layer, so the old look stays, however good the order line is.
- **The order line in the wrong place.** Names already met keep their place; a line further down cannot move them.
- **`:focus` for the ring.** Then each mouse click draws it too.
- **`[aria-pressed]` without a value.** It matches `"false"` as well.

## The whole solution

[[code-tabs]]
