Students ne library computer ko `rack1` se `rack9` naam ke folders mein files se bhar diya hai. Program ek temporary folder banata hai, input ki files usme daalta hai, aur us folder ke andar se `tidy` call karta hai.

**Function `tidy` likho.** Use ye kaam isi order mein karne hain:

1. Har khaali file delete karo, aur har wo file jiska naam kisi bhi letter case mein `.tmp` par khatam hota hai.
2. Naam ka saaf roop wo naam lower case mein hai, har space ki jagah `_`. Jiska naam pehle se saaf hai wo file apna naam rakhti hai. Baaki har file ko uske purane path ke seedhe byte order mein lo, aur usi folder mein saaf naam do. Naam bhar chuka ho to aakhri dot se pehle `_2`, `_3`, ... (pehla khaali) jodo, dot na ho to aakhir mein.
3. Har wo folder delete karo jisme ab koi file nahi.
4. `folders K` print karo, bache folders ki ginti, phir har file ke liye ek line `path|text`, naye paths ke seedhe byte order mein.
