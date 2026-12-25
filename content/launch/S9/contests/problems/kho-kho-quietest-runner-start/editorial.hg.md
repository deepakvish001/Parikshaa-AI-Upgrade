## Samasya

**0 se D tak aisa delay chuno jo sabse kam watches se takraye, aur sabse chhota aisa delay.**

```text
Input       Output
3 12        0 10
2 4 5 6
1 1 1 1
3 5 10 12
```

Chasers delays 1 se 4, akela delay 0, aur delays 5 se 9 block karte hain. To 10 pehla khaali delay hai.

## Samasya samjho

- Runner ki poori daud `d` se tay hoti hai.
- Ek chaser ek tag hai ya koi nahi, takkar kitni bhi lambi ho.
- Sirf 0 se `D` tak ke delays allowed hain.

> **Note:** Squares aur seconds ek billion tak jaate hain, isliye square dar square kuch store nahi ho sakta.

## Hal tak pahuncho

### Example 1: do overlapping watches

Squares 2 se 3 aur seconds 5 se 6 wala chaser delays 2 se 4 block karta hai. Square 1 aur seconds 4 se 6 wala delays 3 se 5. D = 8 ho to delay 0 kisi range me nahi, to jawab 0 tags, delay 0.

**Kyun ye example?** Isse dikhta hai ki do directions wala block delays ki ek simple range ban jaata hai.

### Brute force

Har delay aur har chaser try karo. D ek billion ke paas ho to ye khatam hi nahi hota.

### Optimal

Tag ke liye [l, r] me aisa square x chahiye jisme x + d, [s, e] me ho, yaani d, [s - x, e - x] me. Ye ranges milkar [s - r, e - l] banati hain. Ab gino ki delay ko kitni ranges cover karti hain. Ginti sirf range khatam hone ke theek baad ghatti hai, to 0..D ke andar delay 0 aur har e - l + 1 ko sorted kram me do pointers se check karo.

## Code likho

Input padho, `quietStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kho-kho-quietest-runner-start-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf bina tag wala delay dhoondhna. Jawab 2 ya zyada bhi ho sakta hai.

**Variable badlo jab tak har rukawat ek interval na ban jaaye.**
