## Samasya

**l se r tak ki saari lengths par gino ki k AC coaches kitne tareekon se lagein, jab kinhi do ke beech kam se kam d coaches hon.**

```text
Input     Output
4         10
2 5 2 1   1
3 3 2 1   34
4 6 3 0   0
3 4 3 2
```

Plan 1 me lengths 2 se 5 tak 0, 1, 3 aur 6 layouts dete hain, sum 10 hai.

## Samasya samjho

- Layout ek length aur AC positions ka set hai.
- Gap `d` sirf padosi AC coaches ke beech chahiye; dono siron par kuch nahi.
- `k = 0` ho to har length ek baar ginti hai.

> **Note:** `(k-1)d` 10^10 tak ja sakta hai, to ye 32 bit me nahi aata.

## Hal tak pahuncho

### Example 1: do AC coaches, beech me ek coach

Lengths 3 se 4, k = 2, d = 1. Length 3 me jodi (1,3) hai. Length 4 me (1,3), (1,4) aur (2,4). Total 4. Formula se: low = 2, high = 3, aur C(4,3) - C(2,3) = 4.

**Kyun ye example?** Har layout haath se likha ja sakta hai, aur ghatana saaf dikhta hai.

### Brute force

Har length ke liye `C(n-(k-1)d, k)` nikaalo aur jodo. Ek plan me 100000 lengths ho sakti hain aur 30000 plans hain.

### Optimal

Aakhri ko chhodkar har AC coach ke baad ke `d` zaroori coaches hata do. Bache `m = n-(k-1)d` me se koi bhi `k` positions theek ek layout deti hain, to ginti `C(m, k)` hai. Lengths ke saath `m` `low` se `high` tak chalta hai. Pascal triangle ke column sum se `C(high+1, k+1) - C(low, k+1)` milta hai, jahan negative ya bahut chhote top wala binomial 0 hai. Factorials aur inverse factorials 200005 tak pehle bana lo, kyunki `k = 0` par `high` `r + d` ho sakta hai.

## Code likho

Input padho, `layouts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ac-coaches-apart-any-length-run]]

Time complexity O(R + q), R is the largest r plus d hai aur extra space O(R) hai.

Aam galti: `C(low+1, k+1)` ghatana. Isse length `l` khud kat jaati hai.

**Ek hi bottom wale binomials ka sum do binomials ka ek antar hai.**
