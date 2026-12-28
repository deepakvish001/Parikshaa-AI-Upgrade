## The idea

A seat already has two spare boxes, `::before` and `::after`. One becomes the arrow, the other the text. Both exist all the time and are only made visible, so nothing on the page moves.

## Step by step

**1. The seat is the ruler.** `.seat { position: relative; }` makes both boxes measure from it. `100%` is then the seat's height, so the gap is easy to read:

```css
.seat::after {
  content: attr(data-tip);
  bottom: calc(100% + 10px);
  width: 160px;
}
```

`attr()` brings each seat's own text. One rule serves all 16 seats.

**2. Centre, then correct the ends.** `left: 50%` puts the left edge in the middle; `translateX(-50%)` pulls back half of the box's own width. On a phone the outer boxes would leave the screen, so they line up with their seat:

```css
.row li:last-child .seat::after { right: 0; left: auto; transform: none; }
```

`transform: none` matters: otherwise the old shift stays. The arrow is a separate box, so it stays over the seat.

**3. The arrow** is a 16 by 8 rectangle with `clip-path: polygon(0 0, 100% 0, 50% 100%)`: two upper corners and the middle of the lower edge.

**4. Show it to everybody.** `:hover` is for the mouse, `:focus-visible` for the keyboard. In `prefers-reduced-motion: reduce` the transition goes, but the tooltip still shows.

**5. `pointer-events: none`.** A box with `opacity: 0` is still there for the mouse. Without this line, unseen boxes cover the row above.

The same words are in each button's `aria-label`: a tooltip must not be the only place for them.

## Common mistakes

- **Only `:hover`.** A keyboard user learns nothing.
- **`li:nth-child(6)` for the last seat.** The side berths have four in a row.
- **`overflow: hidden` on the coach** to stop the scrolling. It cuts the text off.

## The whole solution

[[code-tabs]]
