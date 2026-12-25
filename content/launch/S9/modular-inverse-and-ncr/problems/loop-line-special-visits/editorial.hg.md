## Samasya

**L se R tak ke wo stops t gino jinpar train station x par hoti hai.**

```text
Input          Output
4              2
7 3 1 0 3 20   1
7 3 1 1 7 7    5
5 2 0 3 5 30   0
7 0 2 5 1 9
```

`m = 7`, `a = 3`, `s = 1`, `x = 0` ke liye achhe stops 2, 9, 16 waghera hain. 3 se 20 tak do hain.

## Samasya samjho

- Stop `t` par train `(s + a*t) mod m` par hai.
- Dono sire `L` aur `R` dekhe jaate hain.
- `a = 0` ka matlab train station `s` se hilti hi nahi.

> **Note:** `m` aksar prime nahi hota, to inverse ke liye Fermat wala niyam yahan nahi chalta.

## Hal tak pahuncho

### Example 1: common factor wala loop

m = 8, a = 6, s = 0, x = 4. g = 2, 4 ko divide karta hai. Divide karo: 3t = 2 modulo 4. 3 ka modulo 4 me inverse 3 hai, to t0 = 6 mod 4 = 2. Achhe stops 2, 6, 10, 14 hain.

**Kyun ye example?** Isme gcd 1 se bada hai aur modulus prime nahi hai.

### Brute force

Train ko stop dar stop tab tak chalao jab tak wo station `s` par wapas na aaye, phir repetition use karo. Ek chakkar me 10^9 stops ho sakte hain, aur 10000 sawaal hain.

### Optimal

Hume `a*t = x - s` modulo `m` chahiye. `g = gcd(a, m)` lo. `g`, `x - s` ko divide na kare to jawab 0 hai. Warna teeno ko `g` se divide karo. Ab `a/g` aur `m/g` ka gcd 1 hai, aur extended Euclid inverse deta hai. To pehla achha stop `t0` hai aur baaki har `m/g` stops par aate hain. `N >= t0` ho to `N` tak ki ginti `(N - t0) / (m/g) + 1` hai, warna 0. Jawab `R` wali ginti minus `L - 1` wali ginti hai.

## Code likho

Input padho, `visits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:loop-line-special-visits-run]]

Time complexity O(q log m) hai aur extra space O(1) hai.

Aam galti: negative `N - t0` ko divide hone dena. C++ aur Java use zero ki taraf round karte hain aur ek aisa stop gin lete hain jo hai hi nahi.

**Linear congruence ka hal tabhi hota hai jab gcd right side ko divide kare.**
