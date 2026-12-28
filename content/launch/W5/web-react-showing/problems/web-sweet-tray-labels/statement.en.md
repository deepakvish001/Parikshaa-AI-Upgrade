In the glass counter of Madhur Sweets every tray has a label. Today each label says `Sugar-free` and `Contains nuts`, even the one on the jalebi, and nobody believes the labels any more. **Change the component `TrayLabel` in `tray-label.jsx` so that a mark stands on a label only when it is true.** The counter, `sweet-counter.jsx`, is given, with its two buttons.

A label gets four props: `name`, `price`, and `sugarFree` and `nuts`, which are `true` or `false`. Name and price are ready. The marks are these:

- an element with the classes `mark sugar` and the text `Sugar-free`, only when `sugarFree` is true
- an element with the classes `mark nuts` and the text `Contains nuts`, only when `nuts` is true

The two do not depend on each other: a tray may have both marks, one of them, or none. A mark that is not true is not there at all. No other word stands in its place, and no empty pill.

For "this, or nothing" there is `condition && something` inside the braces: `{raining && <p>Take an umbrella</p>}` puts the paragraph on the page when `raining` is true. When it is `false`, React draws nothing.

**Example.** `<TrayLabel name="Kaju katli" price={960} sugarFree={false} nuts={true} />` shows `Kaju katli`, `₹960 a kg` and the one mark `Contains nuts`.
