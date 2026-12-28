Nadipur Today news ke upar ek patti me mausam dikhata hai. Iske liye ek partner, Skynote, humein ek script deta hai aur uske har run ka bill bhejta hai.

**Patti ko bharo, `components/weather-strip.tsx` me.** Script `/partner/weather` par milti hai. Chalne par wo `window.skynote` set karti hai. Phir `window.skynote.draw(box, ward)` ek ward ka mausam kisi element me likh deta hai.

- Patti wo element hai jiski class `weather` hai. Mausam aane tak usme `The weather is coming` likha hota hai. Ye text server ke HTML me pehle se hai.
- Phir wo usi `ward` ka mausam dikhati hai jo use diya gaya, aur kuch nahi.
- Script **page ke usable hone ke baad** chalti hai. Page ko uske liye rukna nahi chahiye.
- Reader masthead ke links se ek page se doosre page par jaata rahe, to bhi script **ek baar** chalti hai. Reload ke baad wo phir chal sakti hai.
- Har patti ko uska mausam milta hai: doosre page par bhi, aur tab bhi jab reader front page se jaakar wapas aata hai.
- Jis page par patti nahi, wahan script nahi chalti.

Script `<html>` par do nishaan chhodti hai:

| Nishaan | Matlab | Sahi value |
|---|---|---|
| `data-weather-runs` | kitni baar chali | `1` |
| `data-weather-start` | page usable hone se `before` ya `after` | `after` |

Example: front page ki patti ka ward `Ghat` hai aur wo `Ghat: 24°C, light wind from the river` dikhati hai.
