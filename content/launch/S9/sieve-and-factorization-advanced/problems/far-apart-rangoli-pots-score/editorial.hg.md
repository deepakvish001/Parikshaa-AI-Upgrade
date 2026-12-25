## Samasya

**Do pots ke gcd guna unki doori ki sabse badi value batao.**

```text
Input     Output
4         9
6 5 4 9
```

6 aur 9 gram wale pots position 1 aur 4 par hain. Unka gcd 3 hai aur doori 3, to 9 milta hai.

## Samasya samjho

- Position matter karti hai, to line ko sort nahi kar sakte.
- Do pots alag hone chahiye, par unki values barabar ho sakti hain.
- Jawab karib 10^10 tak ja sakta hai, to 64 bit chahiye.

> **Note:** gcd 1 wale pair ko bhi uski doori milti hai, to jawab kam se kam 1 hai.

## Hal tak pahuncho

### Example 1: ek number jo line me hai hi nahi

Pots 10, 1, 1, 15 lo. d = 5 ke multiples position 1 aur 4 par hain, to 5 guna 3 yaani 15. Kisi pot me 5 gram nahi hai, phir bhi 5 try karna padta hai.

**Kyun ye example?** Best d ka kisi pot ki value hona zaroori nahi.

### Brute force

Saare pairs ka gcd lo. 100000 pots par ye karib 5 billion gcd hain.

### Optimal

Sawal ulta karo. `d` tay karo aur sirf wo pots dekho jinki value ko `d` divide karta hai. Unme sabse door ke do pots pehla aur aakhri hain. Unka asli gcd kam se kam `d` hai, to `d` guna doori unke asli score se zyada kabhi nahi. Aur `d` best pair ke gcd ke barabar ho to ye best score se kam nahi. Isliye in sab me sabse bada hi jawab hai. Saare `d` ke saare multiples dekhne me karib `A log A` steps lagte hain.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:far-apart-rangoli-pots-score-run]]

Time complexity O(n + A log A) hai aur extra space O(A) hai.

Aam galti: sirf pehle ya aakhri pot wale pairs try karna, ya product ko 32 bit me rakhna.

**Jab exact gcd mushkil ho, to multiple allow karo aur dekho ki maximum badalta hi nahi.**
