## Samasya

**Ek SIM ki padosi pings ke beech namumkin chhalangein dhoondho, aur judi hui chhalangon ko incidents mein milao.**

## Samasya samjho

Teen ideas ek saath hain: har ping ko pichhli se milao, shahar-jodi ko dono dishaon mein dhoondho, phir lagatar flags ko group karo.

> **Note:** `LAG` lagane se pehle anjaan towers hata do. Warna NULL row do shaharon ke beech baith kar chhalang chhupa deti hai.

## Hal tak pahuncho

Bengaluru 09:00, Delhi 09:40, Mumbai 10:10 lo. Dono steps namumkin hain aur Delhi ping dono mein hai. **Kyun ye example?** Ise 3 pings ka ek incident hona chahiye, 2 ke do nahi.

Har SIM ki pata wali pings ko `ROW_NUMBER` se number do, aur `LAG` se pichhla shahar aur time lo. `city_gap` ko dono naamon ke `MIN` aur `MAX` par join karo, isse stored order milta hai. Flag wale steps mein `rn - ROW_NUMBER()` lagatar walon ke liye same rehta hai: gaps and islands. Incident apne pehle flag step se ek ping pehle shuru hota hai.

## Code likho

Doosra tab pichhli ping subquery se nikalta hai aur jab bhi step mumkin ho, nayi chain kholta hai; 2 ya zyada pings wali chains incidents hain.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein aakhri Mumbai ping kisi incident mein nahi hai.

**Time complexity:** sort aur windows ke liye `O(N log N)`, plus har step par `city_gap` mein ek index lookup.

**Aam galtiyan:** `<` ki jagah `<=`, jodi ko ek hi disha mein dhoondhna, aur incidents ko date se group karna.
