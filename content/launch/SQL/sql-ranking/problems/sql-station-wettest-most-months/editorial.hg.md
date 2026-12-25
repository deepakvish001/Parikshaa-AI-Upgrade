## Samasya

**Pata karo ki kaunsa station, ya kaunse stations, sabse zyada mahinon mein baarish mein sabse upar rahe.**

## Samasya samjho

Teen sawaal ek ke upar ek hain: kitni baarish hui, har mahina kisne jeeta, aur sabse zyada baar kaun jeeta.

- Tie do jagah ho sakta hai: mahine ke andar aur aakhri ginti mein.
- Poora sookha mahina kisi ko taaj nahi deta.

> **Note:** Saal aur mahina saath mein group karo. July 2025 aur July 2026 alag muqable hain.

**Kyun ye example?** Ambari ko June jeetne ke liye do readings jodni padti hain, isliye akeli readings compare karne se winner galat aata.

## Hal tak pahuncho

Pehle, har station aur `strftime('%Y-%m', read_on)` ke liye `SUM(rain_mm)`.

Doosra, har mahine ke andar rank. `RANK` top par barabar har station ko 1 deta hai, jabki `ROW_NUMBER` unme se kisi ek ko tukke se chunta. Pehle woh totals hata do jo 0 se upar nahi; NULL total bhi is test mein fail hota hai.

Teesra, har station ki pehli places gino. Har woh station rakho jiski ginti maximum ginti ke barabar hai. Yahan `LIMIT 1` joint winner ko chhupa deta.

Doosra tab har mahine ka maximum nikal kar usse wapas join karta hai.

## Code likho

Teen blocks: `monthly`, `placed`, `wins`. Aakhri query naam jodti hai aur maximum lagati hai. `'2026-07'` text par `MIN` aur `MAX` chalte hain kyunki woh time ki tarah sort hota hai.

[[code-tabs]]

## Jaancho aur seekho

Shared mahina, shared aakhri ginti, sookha mahina aur do saalon ka same mahina try karo.

**Time complexity:** `N` readings par grouping aur ranking `O(N log N)` hai.

**Seekh:** tie ke baare mein har level par poochho, sirf aakhri par nahi.
