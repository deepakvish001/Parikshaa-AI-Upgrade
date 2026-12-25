## Samasya

**Pehle badhte phir ghatte loads ka peak, das lakh tak shelves me, zyada se zyada 29 readings se dhoondho.**

```text
Input        Output
10 7 5 9 3   7 2000000000
```

Load shelf 7 tak chadhta hai aur uske baad girta hai, to jawab shelf 7 aur uska load hai.

## Samasya samjho

- Ek akeli reading kuch nahi batati; do readings ka milana hi batata hai.
- Do probes me baayan chhota ho to peak uske daayin taraf hai.
- Warna, barabar load samet, peak daayein probe ke baayin taraf hai.

> **Note:** Padosi milane se range aadhi hoti hai par do readings lagti hain: yahan lagbhag 40, jo zyada hain.

## Hal tak pahuncho

### Example 1: saat shelves

`n = 7` lo, loads 1, 3, 5, 9, 8, 6, 4. Range 0 aur 8 ke strictly beech hai. Shelves 3 aur 5 padho: 5, 8 se chhota hai, to 3 tak sab hata do. Shelf 5 dobara kaam aati hai, sirf shelf 6 nayi hai: 8, 6 se bada hai, to 6 se aage hata do. Ab shelf 4 padho: 9, 8 se bada hai. Jawab shelf 4 hai.

**Kyun ye example?** Isse dikhta hai ki purani reading theek wahin padti hai jahan agle step ko chahiye.

### Brute force

Shelf 1 se chalo jab tak load badhe. Isme das lakh readings lag sakti hain.

### Optimal

Fibonacci numbers lo jab tak ek, `F(k)`, `n + 1` ya usse bada na ho. Peak `lo = 0` aur `lo + F(k)` ke strictly beech hai. `lo + F(k-2)` aur `lo + F(k-1)` par probe karo. Haarne wala sira kaato, range ki lambai `F(k-1)` reh jaati hai. Kyunki `F(k) = F(k-1) + F(k-2)`, bacha hua probe chhoti range ke do points me se ek pehle se hai. To har step me ek hi reading. `n` ke aage ki positions ko bina pooche girta hua nakli load do. Das lakh shelves par 29 readings lagti hain.

## Code likho

Input padho, `heaviestShelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heaviest-shelf-twenty-nine-rea-run]]

Time complexity O(log n), at most 29 questions hai aur extra space O(log n) hai.

Aam galti: bache hue probe ko dobara poochna, jisse ginti lagbhag dugni ho jaati hai.

**Jab har sawaal mehenga ho, probes aise rakho ki purane jawab kaam ke rahein.**
