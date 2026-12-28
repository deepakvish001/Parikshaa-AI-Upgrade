Ek mandi ka server rate lists bhejta hai. Phone apni **own** cache mein copy rakh sakta hai. Traders ka office sabke liye ek **shared** cache mein copies rakhta hai. Server har list ke saath header `Cache-Control` mein batata hai ki cache kya kar sakti hai.

Uski value mein **directives** hote hain, beech mein comma; comma se pehle aur baad mein ek ek space ho sakta hai. Directive ek naam hai, ya naam, `=` aur value: `no-cache`, `max-age=60`. Naam mein bade aur chhote letters ka matlab ek hi hai.

**`checkCopy(place, age, passed, control)` likho.** `place` `own` ya `shared` hai. `age` batata hai ki is cache mein aate waqt list pehle se kitne seconds purani thi (header `Age`). Uske baad `passed` seconds beet chuke hain. `control` `Cache-Control` ki value hai, ya khaali text. Ab kisi ko list chahiye. Jo jawab pehle fit ho wahi return karo:

1. `not stored`, jab `no-store` ho, ya jab `private` ho aur cache shared ho.
2. `ask`, jab `no-cache` ho: copy rakhi jaati hai, par har use se pehle server se poocha jaata hai.
3. List ki ek **lifetime** hoti hai, seconds mein: shared cache mein `s-maxage` ki value agar wo ho, baaki har case mein `max-age` ki value. Own cache `s-maxage` ko nahi dekhti. Lifetime na ho to `ask`.
4. `use`, jab `age + passed` lifetime se **kam** ho. Warna `ask`.

Baaki saare directives chhod diye jaate hain. Asli caches aur bhi directives jaanti hain, aur lifetime na ho to andaza laga sakti hain.

Function ke aas paas ka program sawaal padhta hai aur print karta hai.
