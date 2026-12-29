**In `style.css`, write the letters and space of the price slip in `rem`, so that they grow with the button "Bigger text".** Now every size is in `px`.

`1rem` is the font size of the `<html>` element. It is `16px` at first. One press makes it `20px`, a second `24px`, and **Normal text** brings `16px` back.

| Part | What | At first |
|---|---|---|
| `.slip` | padding, all four sides | `24px` |
| `.crop` | letters | `28px` |
| `.line` | letters | `18px` |
| `.line` | padding above and below | `12px` |
| `.total` | letters | `36px` |
| `.note` | letters | `14px` |

- At first the slip looks exactly as now.
- The border of `.slip` is always `2px`, also with the biggest text.
- Do not change the font size of `<html>`; that is the button's work. The other files are fixed.

Example: the padding of `.slip` is 24px, and 24 ÷ 16 = 1.5. After one press it is 1.5 × 20 = 30px, after two presses 36px.
