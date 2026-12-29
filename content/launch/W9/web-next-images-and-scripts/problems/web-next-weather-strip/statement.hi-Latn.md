**`components/weather-strip.tsx` me weather strip bharo**, partner Skynote ki script se, jo har run ka bill bhejta hai. `/partner/weather` wali script `window.skynote` set karti hai; phir `window.skynote.draw(box, ward)` ward ka mausam element me likhta hai.

- Patti wo element hai jiski class `weather` hai. Mausam aane tak usme `The weather is coming` likha hota hai. Ye text server ke HTML me pehle se hai.
- Phir wo usi `ward` ka mausam dikhati hai jo use diya gaya, aur kuch nahi.
- Script **page ke usable hone ke baad** chalti hai. Page ko uske liye rukna nahi chahiye.
- Masthead ke links se pages badalne par bhi script **ek baar** chale. Reload ke baad phir chal sakti hai.
- Har patti ko mausam mile: doosre page par, aur front page par wapas aane par bhi.
- Jis page par patti nahi, wahan script nahi chalti.

Script `<html>` par do nishaan chhodti hai:

| Nishaan | Matlab | Sahi value |
|---|---|---|
| `data-weather-runs` | kitni baar chali | `1` |
| `data-weather-start` | page usable hone se `before` ya `after` | `after` |

Example: front page ki patti ka ward `Ghat` hai aur wo `Ghat: 24°C, light wind from the river` dikhati hai.
