## The idea

Some text means more than its letters. The 3 in 10³ is not a digit of a longer number. `RWH` hides two words. `2:15 pm` is a moment that a calendar could keep. Each of the four tags writes that missing part into the page.

## Step by step

**1. Low and high.** In a formula the low 2 counts atoms: two of hydrogen in H₂O. The high 2 in m² means metre times metre. And 10³ is 10 × 10 × 10, which is 1,000. The sum on the chart is right: 100 m² of roof under 10 mm of rain holds 1 m³ of water, and that is 1,000 litres.

**2. The short form.** The long form sits in `title`, and a mouse resting on the word shows it. On a phone nobody sees it. If every reader must know the words, write them out once: "rainwater harvesting (RWH)".

**3. The time for programs.** People read the text, programs read `datetime`:

```html
<time datetime="14:15">2:15 pm</time>
```

`06-11-2026` could be June or November. The form with the year first has one meaning everywhere. For an hour after noon, add 12.

## Common mistakes

- **The whole piece inside.** In `<sub>H2O</sub>` everything sinks. Only the number goes in.
- **`<sup>` to make text small.** The tag is for text whose place has a meaning. For looks there is CSS.
- **One digit for the day.** `2026-11-6` is not valid, `2026-11-06` is.
- **Ready-made signs.** Unicode has `²`, but not a small sign for every letter. The tags work for any text.

## The whole solution

[[code-tabs]]
