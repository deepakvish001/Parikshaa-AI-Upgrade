## The idea

A theme is not a list of thirty colours. It is **two decisions per club**, a hue and a corner, and one set of formulas that every club shares. The hard part is where the formulas are worked out.

## Step by step

**1. The decisions.** Each club says two things and nothing more:

```css
[data-club="owls"] { --hue: 262; --radius: 20px; }
```

**2. The formulas.** They stand on *every* element that begins a club:

```css
[data-club] {
  --deep: hsl(var(--hue) 70% 18%);
  --main: hsl(var(--hue) 70% 30%);
  --small-radius: calc(var(--radius) / 2);
}
```

`[data-club]` without a value matches the `<html>` tag, the champions' card and the guest's card. Each works out its own shades from its own hue. The guest needs no rule of its own.

**3. The parts.** They only name a shade: `.button { background-color: var(--main); }`. No part knows how many clubs there are.

## Why `:root` is a trap

`var()` is replaced on the element where the line is written. With `--main` on `:root`, the browser puts in the hue of the page and gets one finished violet. That finished colour is inherited. The card changes `--hue`, but nobody asks for it again.

Changing the club still works, since `:root` itself changes. The mistake shows only when two clubs are on one page.

## The states

- **Under the mouse.** `:hover` and `:disabled` are equally strong, so the later rule wins. A disabled button can be hovered too: right after a booking the mouse is still on it. Put its rule last.
- **Focus.** `:focus-visible` is true for keyboard users and for text fields. The space of `3px` lets the ring stand on the white card, where it is easy to see.

## Can everybody read it?

| Pair | kites | owls | terns | needed |
|---|---|---|---|---|
| white on main | 8.8 | 12.7 | 5.3 | 4.5 |
| deep on pale | 11.4 | 12.9 | 9.0 | 4.5 |
| disabled words | 5.5 | 5.9 | 4.9 | none |
| line on white | 5.7 | 7.5 | 4.0 | 3 |
| spark on pale | 3.9 | 3.6 | 8.5 | 3 |

Equal lightness in `hsl()` is not equal to the eye: teal is much brighter than violet. A yellow club with hue 60 gets only 4.1 for white on main, so it would need a darker main. Test each new hue.

## Common mistakes

- **`:focus` for `:focus-visible`.** The ring stays after every mouse click. People then remove it, and keyboard users lose their place.
- **A ring in a typed colour.** It suits the first club and looks lost in the others.
- **Shades typed for each club.** It works for three clubs and fails for the guest.

## The whole solution

[[code-tabs]]
