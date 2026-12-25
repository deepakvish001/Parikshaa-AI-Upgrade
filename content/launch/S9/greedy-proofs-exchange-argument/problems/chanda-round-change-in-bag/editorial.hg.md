## Samasya

**Gharon ka aisa kram chuno ki sabse kam shuruaati rakam lage.**

```text
Input   Output
4       4
10 -3
5 3
8 -6
2 4
```

Do bharne wale gharon ke baad, 4 daalne par thaile me 11 hote hain, jo baaki dono ke liye kaafi hai.

## Samasya samjho

- `a` pahunchne ki shart hai, kharch hone wala paisa nahi.
- Thaila sirf `b` se badalta hai.
- `b ≥ −a` ka matlab thaila kabhi zero se neeche nahi jaata.

> **Note:** Jawab karib 4·10^13 tak ja sakta hai, isliye 64-bit integers lo.

## Hal tak pahuncho

### Example 1: do nuksaan wale ghar

(10, -10) aur (8, -1) lo. Pehle pehla ghar jaane par 10 lagte hain, aur phir 8 bhi dikhane hain, yaani kul 18. Pehle (8, -1) jaane par sirf 11. Doosre ghar ka a + b bada hai, 0 ke muqable 7.

**Kyun ye example?** Bade need wala ghar hamesha pehle nahi aata.

### Brute force

Saare kram aazmao. 40000 gharon par ye namumkin hai.

### Optimal

`b ≥ 0` wale ghar aage kisi ka nuksaan nahi karte, to unhe pehle karo. Unme sabse chhota `a` pehle, kyunki thaila sirf badhta hai. `b < 0` wale do gharon me x ko y se pehle jaane par `max(a_x, a_y − b_x)` chahiye. Doosre kram se milane par dikhta hai ki x pehle jaaye jab `a_x + b_x` bada ho. To nuksaan wale gharon ko `a + b` se sort karo, bada pehle, phir ek baar chalo aur sabse badi kami note karo.

## Code likho

Input padho, `smallestFloat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chanda-round-change-in-bag-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: nuksaan wale gharon ko sirf `a` ya sirf `b` se sort karna.

**Faayde pehle, kam need se; nuksaan zyada need plus change se.**
