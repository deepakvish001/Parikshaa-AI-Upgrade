## Samasya

**Wo athletes batao jo ek aur attempt ke baad bhi sabse upar aa sakte hain.**

```text
Input         Output
4             2
720 700 760   1 2
750 710 700
690 680 740
710 0 745
```

Bib 2, best 750 ke saath aage hai. Bib 1, 760 tak ja sakta hai, to wo jeet sakta hai. Bib 3 aur 4, 750 tak nahi pahunchte.

## Samasya samjho

- Foul se kuch nahi badalta, to baaki sab athletes ko jaisa hai waisa rakh sakte hain.
- Lamba aakhri jump kisi ki rank kabhi kharab nahi karta.
- Ranking pehle do numbers aur phir bib dekhti hai.

> **Note:** Isliye har athlete ke liye sirf ek case check karna hai.

## Hal tak pahuncho

### Example 1: chhota jump jo phir bhi kaam aata hai

Bib 1 ke paas 800 aur 500 hain aur wo jump nahi kar sakta. Bib 2 ke paas 800 aur 400 hain aur wo 600 tak jump kar sakta hai. Uska best 800 hi rehta hai, par second best 600 ho sakta hai. Pair 800, 600, pair 800, 500 se aage hai, to bib 2 jeet sakta hai.

**Kyun ye example?** Aakhri jump best se chhota hai, phir bhi winner wahi tay karta hai.

### Brute force

Har athlete ki har length try karo aur har baar table sort karo. 100000 athletes par ye bahut slow hai.

### Optimal

Pehle best, phir second best, phir bib compare karke abhi ka leader nikalo. Kisi athlete ko test karne ke liye baaki sab foul karein aur ye apna maximum `m` jump kare. Agar `m` uske best se kam nahi, to naya pair `(m, best)` hai. Warna `(best, max(second, m))`. Athlete jeetta hai agar wo pehle se leader hai, ya uska naya pair leader se bada hai, ya barabar hai aur bib chhota hai.

## Code likho

Input padho, `canStillWin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:long-jump-final-attempt-who-wi-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aakhri jump best se chhota ho to purana second best hi rakhna.

**Koi ek player jeet sakta hai ya nahi, ye dekhne ke liye use best case do aur baaki sabko worst case.**
