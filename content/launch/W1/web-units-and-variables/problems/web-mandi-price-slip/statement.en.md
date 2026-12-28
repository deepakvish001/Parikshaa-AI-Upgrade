Farmers at the Narayanpur mandi read their price slip on a phone. The button **Bigger text** should help those who cannot read small letters, but the slip does not change, because every size on it is written in `px`. **In `style.css`, write the letters and the space of the slip in `rem`, so that they grow with the button.**

`1rem` is the font size of the page itself, the `<html>` element. It is `16px` at first. One press of the button makes it `20px`, a second press `24px`, and **Normal text** brings `16px` back.

| Part | What | At first |
|---|---|---|
| `.slip` | padding, all four sides | `24px` |
| `.crop` | letters | `28px` |
| `.line` | letters | `18px` |
| `.line` | padding above and below | `12px` |
| `.total` | letters | `36px` |
| `.note` | letters | `14px` |

- At first the slip looks exactly as it does now.
- The border of `.slip` is always `2px`, also with the biggest text.
- Do not change the font size of `<html>`; that is the work of the button. The other files are fixed.

Example: the padding of `.slip` is 24px, and 24 ÷ 16 = 1.5. After one press it is 1.5 × 20 = 30px, after two presses 36px.
