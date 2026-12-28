Gali League ka ek hi page saare clubs ke liye hai. Radio buttons `<html>` tag par `data-club` lagate hain. **`style.css` me themes likho**; baaki sab pakka hai. Ek club do variables hai:

| `data-club` | `--hue` | `--radius` |
|---|---|---|
| `kites` | `14` | `4px` |
| `owls` | `262` | `20px` |
| `terns` | `186` | `12px` |

Baaki sab inhi se banta hai:

| Shade | `hsl()` | Kahan |
|---|---|---|
| deep | hue `70% 18%` | `.band` ka background, card ka `h2`, `.chip` ka text, mouse ke neeche `.button` |
| main | hue `70% 30%` | `.button` ka background |
| line | hue `35% 42%` | `.card` aur `.field` ka border |
| pale | hue `60% 92%` | `.chip` aur `.bar` ka background |
| spark | hue + 150, `70% 30%` | `.bar-fill` ka background |

- Kone: `.card` ka `--radius`; `.button` aur `.field` ka uska aadha.
- Disabled button hue `15% 88%` hai, shabd hue `15% 35%`, mouse ke neeche bhi, jaise booking ke theek baad.
- Keyboard focus par `.button` aur `.field` ko main rang ka `3px` solid outline milta hai, `3px` door. Button par mouse click se nahi dikhta.
- Do cards ka apna `data-club` hai aur wo hamesha usi club jaise dikhte hain. `guest` card apne number apne `style` me laata hai.

**Example:** Satpura Owls chuno: violet page, `20px` ke cards; champions ka card teal aur `12px` ka hi rehta hai.
