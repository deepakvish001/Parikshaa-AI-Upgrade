## Samasya

**Link aur jis page par wo hai uske address se ek poora address banao.**

```text
Input                                                 Output
1                                                     https://school.example/issue3/poems/sun
https://school.example/issue3/poems/rain?page=2#end   https://school.example/issue3/cover
4                                                     https://school.example/contact
<sun>                                                 https://board.example/dates?year=2
<../cover>
</contact>
<https://board.example/dates?year=2>
```

Page ka path `/issue3/poems/rain` hai, isliye folder `/issue3/poems/` hai. `sun` usme judta hai, `..` se `poems` hat jaata hai, aur `/contact` folder ko dekhta hi nahi.

## Samasya samjho

- Link ka case sirf uski shuruaat se tay hota hai.
- Aakhri `/` ke baad page ka apna name folder ka hissa nahi hai.
- Page ka fragment kabhi use nahi hota.

> **Note:** Ye RFC 3986 ka section 5 hai. Browser page ke har link, picture aur script ke liye yahi karta hai. JavaScript mein `new URL(link, page).href` yahan ke inputs par yahi jawab deta hai.

## Hal tak pahuncho

### Example 1: do folder upar ka link

Page `/x/y/z`, link `../../w/.`. Jodne par: `/x/y/../../w/.`. Pieces: `x`, `y` rehte hain, `..` se `y` hata, `..` se `x` hata, `w` raha, aakhri `.` gaya aur `/` chhod gaya. Jawab `/w/` hai.

**Kyun ye example?** Har tarah ka piece ek baar aata hai, aur ant mein slash wala rule dikhta hai.

### Brute force

Pehla dot wala piece kaato aur phir shuru se dekho. 5,000 characters ke path mein aise hazaaron round lag sakte hain.

### Optimal

Link aur page ko hisson mein kaato, case chuno, jodo. Phir ek stack ke saath pieces par ek baar chalo: name push hota hai, `..` pop karta hai, `.` kuch nahi. Stack mein hamesha top se hamari jagah tak ka raasta hota hai, isliye ek pass kaafi hai. Khaali stack ko pop karne se kuch nahi badalta, aur top par yahi rule hai.

## Code likho

Input padho, `resolveLink` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(L) hai.

Aam galti: Query kaatne se pehle saaf karna. `?next=../e` mein `..` bas text hai.

**Pehle kaato, link ki shuruaat dekh kar jodo, aur sirf path ko saaf karo.**
