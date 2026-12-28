A fee receipt takes a while to come. Until then the paper should already have its full size, with grey lines where the text will be. **Write `skeleton.css`**; the HTML, the script and the look of the finished receipt are given. While we wait, `#receipt` has `aria-busy="true"`; then the script fills in the texts and sets it to `"false"`.

**While `aria-busy` is `"true"`,** every `.value`:

- has the background `rgb(221, 228, 217)`;
- is as high as its finished text: `24px`, but `#address` `48px` and `#total` `40px`;
- has `color: transparent`, because an old text may still stand there;
- has a band of light running over it: its `::after`, moved by `transform`, with `@keyframes shine`, `1.5s` a run, without end. The line cuts it off with `overflow: hidden`.

**When it is `"false"`,** nothing of this is left: no grey, no shine, and each text in its own colour.

**Nothing jumps.** The dashed line with the scissors is fixed where the finished receipt ends. The part below it, `#below`, starts exactly there, before and after, on a phone too.

**Example.** The page opens with six grey lines. Press "Let the office answer": Asha Kulkarni's receipt is there, and the button has not moved. Press "Ask for the next receipt": the grey lines are back, and `₹18,450` is not seen.
