The Gali League has one page for all clubs. Radio buttons set `data-club` on the `<html>` tag. **Write the themes in `style.css`**; the rest is fixed. A club is two variables:

| `data-club` | `--hue` | `--radius` |
|---|---|---|
| `kites` | `14` | `4px` |
| `owls` | `262` | `20px` |
| `terns` | `186` | `12px` |

All else comes from them:

| Shade | `hsl()` | Where |
|---|---|---|
| deep | hue `70% 18%` | `.band` background, `h2` in a card, `.chip` text, `.button` under the mouse |
| main | hue `70% 30%` | `.button` background |
| line | hue `35% 42%` | border of `.card` and `.field` |
| pale | hue `60% 92%` | background of `.chip` and `.bar` |
| spark | hue + 150, `70% 30%` | `.bar-fill` background |

- Corners: `.card` has `--radius`; `.button` and `.field` have half of it.
- A disabled button is hue `15% 88%`, its words hue `15% 35%`, even under the mouse, as right after a booking.
- On keyboard focus, `.button` and `.field` get a `3px` solid outline in main, `3px` away. A mouse click on a button gives none.
- Two cards have their own `data-club` and always look like that club. The `guest` card has its numbers in its `style`.

**Example:** pick Satpura Owls: violet page, `20px` cards; the champions' card stays teal, `12px`.
