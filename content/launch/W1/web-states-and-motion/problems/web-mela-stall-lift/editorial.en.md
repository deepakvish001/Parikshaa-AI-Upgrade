## The idea

`transform` moves a box after the page has been laid out. The browser takes the finished picture and paints it `8px` higher; for everything around it the box is still in its old place. `margin`, `top` or `height` change the layout itself, so the browser must place things again in every frame, and margins push the neighbours too.

## Step by step

**1. Two pictures.** First the end states, without any softness:

```css
.see { opacity: 0; }

.stall:hover,
.stall:focus-within { transform: translateY(-8px); }

.stall:hover .see,
.stall:focus-within .see { opacity: 1; }
```

A link with `opacity: 0` is still there: it has its room, and Tab reaches it. In that moment `:focus-within` shows it.

**2. Then the way between.** Name the property, never `all`:

```css
.stall { transition: transform .3s; }
.see { transition: opacity .3s; }
```

**3. Where the transition stands.** The browser takes it from the state a box is going **to**. On the way back that is the stall at rest. So the transition belongs in the plain rule, which is true in both states.

## Common mistakes

- **Only `:hover`.** The keyboard's focus lands on a link nobody can see.
- **The transition inside the hover rule.** Up is soft, down is a jump.
- **`visibility: hidden` or `display: none` for the link.** Tab passes over it, so `:focus-within` never becomes true.
- **`transition: all`.** It also animates what someone changes next year, a width or a padding, and costs more.

One detail for later: at the very bottom edge the stall rises away from under the mouse and may tremble. Putting `:hover` on a still box around the moving one cures that.

## The whole solution

[[code-tabs]]
