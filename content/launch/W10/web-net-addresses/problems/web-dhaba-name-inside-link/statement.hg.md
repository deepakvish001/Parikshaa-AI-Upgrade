Highway ke khaane ki ek guide har dhabe ko ek link deti hai jiske andar uska naam hota hai. Par `Tea & Toast` ya `₹50 Thali` jaise naamon mein spaces aur signs hote hain, jinhe link waise ka waisa nahi le ja sakta, ya jinka wahan kuch aur matlab hota hai. Isliye naam ko pehle **percent-encode** karte hain.

Ek naam ke rules:

- Letters `A-Z` aur `a-z`, digits `0-9` aur chaar signs `-` `.` `_` `~` waise hi rehte hain.
- Baaki har character encode hota hai. Usme space, `%`, `&`, `/`, `!`, `'`, `(`, `)`, `*`, double quote, `é`, `₹`, Indian scripts ke letters aur emoji bhi hain.
- Character ko encode karne ke liye UTF-8 mein uske bytes lo. Har byte ke liye, usi kram mein, `%` likho aur phir byte ko **do** hexadecimal digits mein, bade letters `A` se `F` ke saath.

UTF-8 text ko bytes mein rakhne ka aam tareeka hai. Ek character ko 1 se 4 bytes lagte hain, aur har byte 0 se 255 tak ka number hai. Jaise space ek hi byte 32 hai, isliye wo `%20` banta hai. Sign `₹` teen bytes 226, 130, 185 hai, isliye wo `%E2%82%B9` banta hai. Node mein `Buffer.from(text, "utf8")` text ke bytes deta hai.

Naam hamesha saada text hai, pehle se encode kiya hua kabhi nahi. Isliye naam mein `%41` sirf teen characters hain, aur uska `%` bhi encode hota hai: `%2541`.

**`encodePart(text)` likho.** Wo encode kiya hua naam return karta hai.

Function ke aas paas ka program naam padhta hai, unke aas paas ke double quotes hataata hai, aur tumhare jawab print karta hai.
