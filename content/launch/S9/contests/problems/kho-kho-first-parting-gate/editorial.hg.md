## Samasya

**Saare runner pairs ke liye us pehle gate ke points jodo jahan pair alag hota hai.**

```text
Input       Output
5           18
1 2 3 5 6
```

Gate 0 se 6 pair milte hain, 1 point ke. Odd codes se phir 2 pair 2 point ke aur 1 pair 4 point ka. Even codes 2 aur 6 gate 2 par 4 ke liye alag hote hain. Sum 18 hai.

## Samasya samjho

- Gate `g` bit `g` dekhta hai, aur bit 0 pehle aata hai.
- Sirf pehli baar alag hona ginta hai; uske baad upar ke bits se farak nahi.
- Same codes kuch nahi jodte.

> **Note:** 80000 runners me karib 3.2 billion pairs hain, isliye pairs ko gucchon me ginna padega.

## Hal tak pahuncho

### Example 1: chaar lagataar codes

Codes 0, 1, 2, 3 lo. Gate 0 par 0 aur 2 left, 1 aur 3 right: 4 pair, 1 point ke. {0, 2} ke andar gate 1 par 1 pair 2 point ka. {1, 3} ke andar gate 1 par ek aur pair 2 ka. Total 8, aur saare 6 pair ek-ek baar gine gaye.

**Kyun ye example?** Isse dikhta hai ki split ke baad dono hisse dobara nahi milte, isliye koi pair do baar nahi ginta.

### Brute force

Har pair lo aur gate 0 se upar check karo. Ye 3.2 billion tak pairs hain, bahut slow.

### Optimal

Jo runners abhi saath hain unke group rakho. Gate g par group ko left (bit 0) aur right (bit 1) me todo. Har left runner har right runner se yahin alag hota hai, to left guna right guna 2^g jodo. Har hisse ke andar aage badho. Har runner har gate par ek baar dekha jaata hai, to kaam 30 guna n hai.

## Code likho

Input padho, `splitScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kho-kho-first-parting-gate-run]]

Time complexity O(30 · n) hai aur extra space O(30 · n) hai.

Aam galti: total ko 32-bit number me rakhna. Wo us limit se bahut upar ja sakta hai.

**Pairs ko ek-ek karke nahi, alag hote waqt gino.**
