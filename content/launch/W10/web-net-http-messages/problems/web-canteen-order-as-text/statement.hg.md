Students college canteen se ek web page par order karte hain. Jab koi "Order" dabata hai, browser canteen ke computer ko ek **request** bhejta hai. HTTP/1.1 mein request saade text ki lines se banti hai:

1. Pehli line mein teen hisse hain, beech mein ek ek space: **method** (kya karna hai, jaise `GET` ya `POST`), **target** (kis cheez ke saath), aur `HTTP/1.1`.
2. Phir **header lines** aati hain, ek ke neeche ek. Har ek mein name, `:`, ek space aur value hoti hai, jaise `Host: canteen.test`.
3. Phir ek khaali line aati hai. Wo headers ko khatam karti hai.
4. Us khaali line ke baad ka sab kuch **body** hai, chahe wo kaisa bhi dikhe. Body na bhi ho, ye chalta hai.

Target `/` se shuru hota hai. Agar usme `?` hai, to pehle `?` se pehle ka text **path** hai aur uske baad ka text **query** hai. `?` na ho to poora target hi path hai.

**`readRequest(lines)` likho.** `lines` ek request ki lines ka array hai. Paanch cheezon ka array return karo: method, path, query, `Host` header ki value, aur header lines ki ginti. Agar query nahi hai, ya `?` ke baad kuch nahi hai, to query `-` hai.

Baat chhoti rakhne ke liye yahan har request sahi bani hui hai, aur theek ek header ka name `Host` hai, bilkul aise hi likha hua. Function ke aas paas ka program input padhta hai aur print karta hai.
