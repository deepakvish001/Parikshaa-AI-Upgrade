The ward office answers complaints on this page. Now many reply boxes stand open together, a half-written reply is lost when its box closes, and **Send** does nothing. **Change `board.jsx`, `complaint-card.jsx` and `reply-box.jsx`.** The other files are fixed. Keep the texts, the labels, the class `complaint` and `aria-expanded`.

- **One box at a time.** **Reply** opens the box of its card and closes any other. Pressing the same button again closes it. `aria-expanded` on each button is `true` or `false` to fit.
- **A draft waits.** When a box is opened again, the text you left there is still in it. Each card has its own text.
- A closed card with a draft shows `Draft kept`. An open card does not, nor does one with nothing or only spaces.
- **Send** adds the text, without spaces at its ends, as the last `li` of a list with the class `replies` inside that card. The draft is then empty and the box closes.
- Nothing or only spaces: **Send** does nothing, and the box stays open.

**Example.** Open Drain is blocked and write `A team comes at 4`. Open Street light is out: the first box closes and its card shows `Draft kept`. Open Drain is blocked again: your text is there.
