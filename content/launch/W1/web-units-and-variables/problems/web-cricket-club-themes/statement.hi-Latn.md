**`style.css` me themes likho**; baaki pakka. Radio buttons `<html>` par `data-club` lagate hain. Ek club do variables:

| `data-club` | `--hue` | `--radius` |
|---|---|---|
| `kites` | `14` | `4px` |
| `owls` | `262` | `20px` |
| `terns` | `186` | `12px` |

Baaki sab inse:

| Shade | `hsl()` | Kahan |
|---|---|---|
| deep | hue `70% 18%` | `.band` background, card ka `h2`, `.chip` text, mouse ke neeche `.button` |
| main | hue `70% 30%` | `.button` background |
| line | hue `35% 42%` | `.card` aur `.field` border |
| pale | hue `60% 92%` | `.chip` aur `.bar` background |
| spark | hue + 150, `70% 30%` | `.bar-fill` background |

- Kone: `.card` `--radius`; `.button` aur `.field` uska aadha.
- Disabled button hue `15% 88%`, shabd hue `15% 35%`, mouse ke neeche bhi, jaise booking ke baad.
- Keyboard focus par `.button` aur `.field` ko `3px` solid main outline, `3px` door. Button par mouse click se nahi.
- Do cards ka apna `data-club`, hamesha usi jaise. `guest` card ke numbers uske `style` me.

**Example:** Satpura Owls: violet page, `20px` cards; champions ka card teal, `12px`.
