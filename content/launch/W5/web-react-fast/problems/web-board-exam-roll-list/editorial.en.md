## A window on a long sheet

Nobody sees 10,000 rows. The box shows ten or eleven. So keep the long sheet, but put on it only the rows that stand behind the box.

The sheet needs its full height, or the scroll bar would lie:

```tsx
<div id="sheet" style={{ position: "relative", height: shown.length * ROW }}>
```

## Which rows?

All rows are 40 px high, so a division is enough. `scrollTop` says how many pixels are above the box:

```tsx
setAbove(Math.floor(event.currentTarget.scrollTop / ROW));
```

We store the number of rows, not the pixels. While a finger moves inside the same row the number stays the same, and React draws nothing.

From there the box needs **eleven** rows, not ten: when it begins in the middle of a row, it ends in the middle of another. Four spare rows on each side cover a quick finger. `Math.max(0, …)` matters, because `slice(-4, 15)` would count from the end and give nothing at the top.

## Every row at its own place

The first row in the page may be row 4312 of the list. Its place comes from the list, not from the slice:

```tsx
style={{ position: "absolute", top: (from + i) * ROW, width: "100%" }}
aria-posinset={from + i + 1}
```

A screen reader finds only about 19 rows in the page. `aria-posinset` and `aria-setsize` tell it "4321 of 10000".

## Another list, back to the top

Our number and the box's own scroll place are two things. Choosing a division sets both to 0. If only the number is set, the box stays far down the sheet and looks at an empty part of it. A `key={division}` on a component that holds the box works too: both start afresh.

## Common mistakes

- Exactly `400 / 40` rows: at a half row, the bottom of the box has a gap.
- The height from `results.length`: a short list ends in a long empty sheet.
- `aria-posinset={i + 1}`: every screenful begins at 1 again.

## When not to do this

The browser's own search (Ctrl+F) finds only rows that are in the page, and printing prints only those. For 200 rows, put them all in the page.

## The whole solution

[[code-tabs]]
