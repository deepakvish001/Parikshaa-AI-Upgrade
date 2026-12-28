## The idea

The notches look like holes, but nothing is cut. They are two circles in the colour of the page, lying on top of the ticket. Half of each circle is over the ticket and half is outside, where nobody can see it. So the task is: draw two circles, and put them in the right place.

## Step by step

**1. The two parts.** A flex row, where the main part grows and the stub keeps its `160px`:

```css
.ticket { display: flex; }
.ticket-main { flex: 1; }
.stub {
  position: relative;
  flex: none;
  width: 160px;
  border-left: 2px dashed #b79ccd;
}
```

`flex: none` matters. Without it a flex item may shrink below its `width` when the other part needs room.

**2. The circles.** `::before` and `::after` give two extra boxes without touching the HTML:

```css
.stub::before,
.stub::after {
  content: "";
  position: absolute;
  left: -13px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #f4eefa;
}
.stub::before { top: -12px; }
.stub::after { bottom: -12px; }
```

`position: absolute` measures from the nearest parent that has a position. That is why `.stub` got `position: relative`: it moves nothing, it only says "measure from me".

**3. Why `-12` and `-13`?** The centre of a 24 px circle is 12 px from its side. So `top: -12px` puts the centre on the top edge. From the left we measure from the inside of the border. The middle of the 2 px line is 1 px further out, so 12 + 1 = 13.

**4. Turn it for the phone.** The parts go below each other, so the line goes to the top and the circles to its two ends:

```css
@media (max-width: 519px) {
  .ticket { flex-direction: column; }
  .stub { width: auto; border-top: 2px dashed #b79ccd; border-left: 0; }
  .stub::before, .stub::after { top: -13px; bottom: auto; }
  .stub::before { left: -12px; }
  .stub::after { right: -12px; left: auto; }
}
```

Read the query as "what is no longer true?" The width, the left border, one `bottom` and one `left` are all undone here.

## Common mistakes

- **No `content`.** Then the pseudo-element does not exist, and no error tells you so.
- **No position on the stub.** The circles are measured from the page and appear in its corners.
- **A phone layout that only turns the parts.** The dashed line then stays at the left, where nothing is torn.
- **Leaving both `left` and `right` on `::after`.** With a fixed width `left` wins, and the notch stays on the wrong side.

## The whole solution

[[code-tabs]]
