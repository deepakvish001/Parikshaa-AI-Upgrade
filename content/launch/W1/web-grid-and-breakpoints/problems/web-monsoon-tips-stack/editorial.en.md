## The idea

A page jumps when the thing above changes its height. So do not swap the tips: **keep all four in the layout, on one and the same grid cell**. The cell must hold them all, so it becomes as high as the longest. Then decide only which one is seen.

## Step by step

**1. One cell for everything.** Normally a grid gives each item its own cell. If you name the cell yourself, several items may share it:

```css
.tips { display: grid; }

.tip,
.stamp { grid-area: 1 / 1; }
```

The row takes the height of its highest item, measured again at every width. By default the tips stretch, so the short ones fill the cell too.

**2. The stamp.** It is in the same cell, but it must not stretch. `place-self` moves one item inside its cell: first up and down, then across.

```css
.stamp { place-self: start end; }
```

It comes last in the HTML, so it is painted over the tips.

**3. Hide, but keep the place.** `visibility: hidden` does exactly what we need. The tip still takes its space, but it is not seen, takes no click, gets no Tab and is not read out:

```css
.tip { visibility: hidden; }

#pick-seeds:checked ~ .tips #tip-seeds,
#pick-drains:checked ~ .tips #tip-drains,
#pick-lightning:checked ~ .tips #tip-lightning,
#pick-cattle:checked ~ .tips #tip-cattle { visibility: visible; }
```

`~` finds a later sibling, and `.tips` comes after the radios. `.panel:has(#pick-seeds:checked) #tip-seeds` works as well.

**4. Show the states on the label.** The radio itself is cut away, so everything a user must see belongs on the label next to it:

```css
.pick:checked + .choice { color: #10272e; background: #f4c95d; }

.pick:focus-visible + .choice { outline: 3px solid #fff; outline-offset: 3px; }
```

The four radios share one `name`. That is why Tab stops at the group only once, and the arrow keys move inside it.

## Three ways to hide

| | Keeps its space | Tab reaches its link |
|---|---|---|
| `display: none` | no | no |
| `opacity: 0` | yes | yes |
| `visibility: hidden` | yes | no |

## Common mistakes

- **`display: none`.** A removed tip has no height, so `.tips` shrinks for a short tip and the helpline jumps.
- **Only `opacity: 0`.** It looks finished. But Tab goes to links nobody can see, and the last tip lies over the others and takes their clicks.
- **`position: absolute` and a fixed height.** Such tips no longer give their parent any height, so you must guess a number. `340px` fits a laptop. On a phone the text needs more lines and runs over the helpline.
- **The outline on the radio.** The radio is cut away, and its outline with it. The keyboard user sees nothing.

## The whole solution

[[code-tabs]]
