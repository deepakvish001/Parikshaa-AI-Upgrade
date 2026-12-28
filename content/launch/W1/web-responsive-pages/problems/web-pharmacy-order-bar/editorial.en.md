## The idea

One page, three places to read it: a phone, a wide screen, a sheet of paper. The bar is a normal part of the page in all three. On a screen it also sticks, once to the bottom and once to the top. On paper nothing can stick, so those rules are written for screens only.

## Step by step

**1. Stick the bar to the bottom of the phone.**

```css
@media screen and (width < 880px) {
  .bar { position: sticky; bottom: 0; margin: 0 -16px; }
}
```

A sticky bar keeps its own place at the end of the page. So at the end of the scroll the last item is free, with no guessed space below the list. The negative margin takes back the side padding of `main`.

**2. Tell the browser what is covered.** Press `Tab` on a low screen. A button behind the bar is inside the window, so the browser sees no reason to scroll. This line gives it one:

```css
html { scroll-padding-bottom: calc(88px + env(safe-area-inset-bottom, 0px)); }
```

The number is a little more than the height of the bar.

**3. Add the safe space, do not replace the padding.**

```css
.bar { padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px)); }
```

On most phones the inset is `0px` and the `12px` stay. On a rounded screen the button moves up, and the green still reaches the edge. The value is only given to a page with `viewport-fit=cover` in its viewport tag, which our HTML has.

**4. Turn the bar into a box.**

```css
.order { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 24px; align-items: start; }
.bar { position: sticky; top: 24px; }
```

`align-items: start` is easy to forget. Without it the box is as tall as the list and has no room to move in.

**5. Print it.** An A4 sheet is about 720px wide between its margins. Without the word `screen`, the phone rules would work on paper too. In `@media print` only colours and hidden parts are left to write:

```css
@media print {
  body { color: #000; background: #fff; }
  .shop-menu, .remove, .place { display: none; }
  .printed-line { display: block; }
}
```

See it in the browser: DevTools, Rendering, emulate `print`.

## Common mistakes

- **`position: fixed` and no room.** A fixed bar takes no space in the page, so the last item stays under it. If you use it, give the list a bottom padding. On paper it is repeated on every sheet.
- **No `scroll-padding-bottom`.** By finger all is well, with the `Tab` key the focus vanishes.
- **A stretched side box.** It scrolls away with the list.
- **`padding-bottom: env(…)` alone.** On an ordinary phone that is 0.

## Going further

- Turned sideways, a phone has its camera on the left or right. All four insets exist: `safe-area-inset-top`, `-right`, `-bottom` and `-left`.
- For a panel as high as the screen use `100dvh`. It follows the browser's address bar as it comes and goes, `100vh` does not.
- `break-inside: avoid` keeps an item from being cut between two sheets, and `@page { margin: 12mm; }` sets the margins of the paper.

## The whole solution

[[code-tabs]]
