## Samasya

**Announcer jo lengths padhta hai unke sum ki expected value nikaalo.**

```text
Input     Output
4         416666681
5 2 8 1
```

Lengths 5, 2, 8, 1 ke chances 1/2, 1/3, 1 aur 1/4 hain, aur weighted sum 137/12 hai.

## Samasya samjho

- Trains ka har order barabar chance wala hai.
- Ab tak ki sabse lambi ke barabar train announce nahi hoti.
- Jawab lengths ko jodta hai, announcements ki ginti ko nahi.

> **Note:** `c` zyada se zyada 80000 hai, modulus se bahut chhota, to uska inverse hamesha hota hai.

## Hal tak pahuncho

### Example 1: top par tie

Lengths 3, 7, 7. 7 ke liye do trains kam se kam 7 ki hain, to har ek ka chance 1/2. 3 ke liye ginti 3 hai, chance 1/3. Sum 7/2 + 7/2 + 3/3 = 8.

**Kyun ye example?** Do barabar trains ek announcement aapas me baant leti hain, isse tie ka niyam dikhta hai.

### Brute force

Saare `n!` orders chalao. 12 trains par hi ye bahut zyada ho jaata hai.

### Optimal

Linearity of expectation se har train ko akela dekh sakte hain. Train `i` theek tab padhi jaati hai jab wo `a[i]` ya zyada length wali baaki sab trains se pehle aaye. Random order me in `c` trains me se har ek ke pehle aane ka chance barabar hai, to chance `1/c` hai. Lengths sort karo; barabar values ke group ke liye `c` uski pehli position se end tak ki ginti hai. `a[i] * inv[c]` jodo, aur 1 se `n` tak ke saare inverses ek pass me banao.

## Code likho

Input padho, `announcedCoaches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-train-announcements-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf lambi trains plus ek ginna, ya barabar trains ko alag `c` dena.

**Random order ke records me poochho ki is item ke baad kise aana zaroori hai.**
