## Samasya

**Library ke har author ko ek baar list karo.**

Pehle sample me chaar me se do books `Premchand` ki hain, par board par woh ek baar aata hai.

## Samasya samjho

`books` ki har row ek copy hai. Isliye ek hi author kai rows bhar sakta hai. Board ko har alag naam ki ek row chahiye, aur sirf woh naam.

> **Note:** `DISTINCT` poori selected row ko compare karta hai. Saath me `shelf` bhi select karoge to do shelf wala ek author do alag rows dega.

## Hal tak pahuncho

Pehle sirf `author` select karo. Naam sahi milte hain, par dohraaye hue. Phir SQL se kaho har ek ko ek baar rakho: yahi `DISTINCT` hai.

**Kyun ye example?** `Premchand` ki ek book shelf `H1` par aur ek `H2` par rakho. Phir bhi woh ek hi baar aana chahiye. Jo query shelf ko bhi dekhti hai, woh yahan pakdi jaati hai.

## Code likho

`SELECT DISTINCT author` likho aur phir `FROM books`. Result me ek hi column hai. Doosra tab yahi naam grouping se nikalta hai, jo tum aage padhoge.

[[code-tabs]]

## Jaancho aur seekho

Ek book ki chaar copies se ek naam aata hai. Ek shelf par do authors se do naam. Khali table se koi row nahi.

**Time complexity:** `books` ka ek scan, phir SQLite dekhe hue naam ek sorted temporary index me rakhta hai, `n` copies aur `k` authors ke liye lagbhag `O(n log k)`. `author` par index ho to yeh step bach jaata hai.

**Yaad rakho:** sirf woh select karo jo unique chahiye, phir `DISTINCT` jodo.
