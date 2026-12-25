## Samasya

**Saari trays barabar karne ke liye prime se multiply aur divide ke kam se kam moves batao.**

```text
Input     Output
3         4
12 18 8
```

2 ke exponents 2, 1, 3 hain aur 3 ke 1, 2, 0. Medians 2 aur 1 hain, to aakhri number 12 hai. Har prime ke 2 moves lagte hain, kul 4.

## Samasya samjho

- Ek move ek tray ko ek prime factor se badalta hai.
- Aakhri number kuch bhi ho sakta hai; kisi tray me hona zaroori nahi.
- Saari trays barabar hain to jawab 0.

> **Note:** 6 se multiply karna ek move nahi hai, kyunki 6 prime nahi hai. Wo do moves hain.

## Hal tak pahuncho

### Example 1: teen chhoti trays

Trays 5, 25 aur 1 lo. Sirf prime 5 matter karta hai, exponents 1, 2 aur 0. Median 1 hai. Kharche 0, 1 aur 1, kul 2 moves.

**Kyun ye example?** Isse dikhta hai ki jis tray me prime nahi hai wo bhi exponent 0 ke saath ginti me hai.

### Brute force

LCM ke har divisor ko aakhri number maan kar dekho. `10^5` numbers ka LCM bahut vishaal hota hai.

### Optimal

Har number ko primes me likho. Ek move ek prime ka theek ek exponent 1 se badalta hai, to kul kharcha primes par jod hai, aur har prime apna aakhri exponent akele chun sakta hai. Numbers ki list ke liye doori ka jod median par sabse kam hota hai. Ek prime ke `n` exponents lo, jinme bina prime wali trays 0 deti hain, aur sabko median par le aao. Sirf aane wale primes matter karte hain. Smallest prime factor sieve factors jaldi deta hai, aur sab lists milkar `20 n` se badi nahi.

## Code likho

Input padho, `minMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:equal-laddoo-trays-prime-moves-run]]

Time complexity O(V log log V + n log V) hai aur extra space O(V + n log V) hai.

Aam galti: median sirf un trays ka lena jinme prime hai.

**Jab kharcha primes par judta hai, to har exponent ko alag se hal karo.**
