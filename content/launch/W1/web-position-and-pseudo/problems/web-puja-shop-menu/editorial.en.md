## The idea

A `z-index` is not a place in the whole page. It is a place inside one group, called a **stacking context**. `.bar` has a position and `z-index: 1`, so it is such a group. The menu's 9999 only wins inside the bar. Outside, the whole bar counts as 1, and pictures with 2 lie over it.

So do not ask "which number is bigger?" Ask "which groups are being compared?"

## Step by step

**1. Close the products into one group.**

```css
main { isolation: isolate; }
```

This makes a stacking context and changes nothing else. The badges' 50 and the pictures' 2 now count only inside `main`. Seen from outside, `main` is at level 0, the bar at 1 and the notice at 30. That is the order we want, and the menu needs no number at all.

**2. Place the menu under its button.**

```css
.picker { position: relative; }
.menu { top: calc(100% + 8px); left: 0; width: 260px; }
```

The menu was absolute already, so it takes no room. Now it is measured from `.picker`, which is as high as the button.

**3. Close it for everybody.**

```css
.menu-button[aria-expanded="false"] + .menu { display: none; }
```

The style reads the same attribute that a screen reader does, so the two can never disagree. `display: none` also takes the links out of the Tab order.

## Common mistakes

- **A bigger number on the menu.** It cannot leave its group, whatever the number.
- **`z-index: 10` on the bar.** It beats the pictures but not the badges' 50. On a laptop you may not notice; on a phone a badge sits on a link.
- **`z-index: 9999` on the bar.** Now the menu covers the notice too.
- **`opacity: 0` for closed.** The links are invisible, but Tab still stops on them.

## The whole solution

[[code-tabs]]
