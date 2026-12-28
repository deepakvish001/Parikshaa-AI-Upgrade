Farhan of class 8 B gives a talk on the monsoon. **Write `script.js`** so that he can move the ten slides with keys alone.

`SLIDES` in `data.js` holds the slides, each with its `chapter`. In the locked `draw.js`, `drawSlide(0)` draws the first slide and writes `Slide 1 of 10` into `#where`.

| Key | What happens |
|---|---|
| `ArrowRight`, `ArrowLeft` | one slide on, one back |
| `Shift` + `ArrowRight` | to the first slide of the next chapter |
| `Shift` + `ArrowLeft` | to the first slide of this chapter; already on it, to that of the chapter before |
| `Home`, `End` | to the first slide, to the last |
| `b` or `B` | `#slide` gets `hidden` and the screen is black; once more shows it again |

- Where there is no such slide or chapter, nothing changes.
- While the screen is black, the other keys still change the slide, and it stays black.
- The keys work wherever the focus is, except in the field `Notes`. There they belong to the text.
- These keys never scroll the page. All others, such as `Tab`, work as always.

**Example.** On slide 8, in chapter 3, `Shift` + `ArrowLeft` leads to slide 6, then to 5, then to 1.
