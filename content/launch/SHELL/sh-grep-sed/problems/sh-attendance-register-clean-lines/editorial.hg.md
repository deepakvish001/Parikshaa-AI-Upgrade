## Samasya

**File ki kaunsi lines na khaali hain na note?**

```text
Input          Output
# class 7B     Asha present
Asha present   Ravi absent

Ravi absent
```

Pehli line `#` se shuru hai aur teesri khaali hai, isliye sirf do attendance lines print hoti hain.

## Samasya samjho

- Khaali matlab empty, ya sirf spaces aur tabs.
- Note hai ya nahi, ye sirf pehla dikhne wala character batata hai.
- Rakhi gayi lines bilkul waise hi print hoti hain, shuru ke spaces samet.

> **Note:** Jab faaltu lines ko batana aasaan ho, unhe match karo aur `-v` se match ulta kar do.

## Hal tak pahuncho

### Example 1: Notes aur gaps

Lines lo `  # ask Sir`, `Ravi #2 present`, teen spaces wali line aur `Tara`. Pehli blanks ke baad `#` se shuru hoti hai, to jaati hai. Doosri `R` se shuru hai, to `#` hone par bhi rehti hai. Teesri blanks ke baad khatam ho jaati hai, to jaati hai. `Tara` rehti hai.

**Kyun ye example?** Har line pattern ke alag hisse ko test karti hai.

### Brute force

Bash loop har line ke blanks hata kar pehla character dekh sakta hai. Tabs aur backslashes mein dhyaan chahiye aur hazaron lines par dheema hai.

### Optimal

Pattern `^[[:space:]]*(#|$)` sab keh deta hai. `^` match ko line ki shuruaat se baandhta hai. `[[:space:]]*` spaces aur tabs ki character class hai, zero ya zyada baar. Phir `(#|$)` ya to `#` maangta hai ya line ka end, to ek pattern notes aur khaali lines dono pakadta hai. `-E` se brackets aur `|` seedhe likh sakte hain, aur `-v` har wo line print karta hai jo match nahi karti.

## Code likho

Input padho, `real_lines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(1) hai.

Aam galti: Anchor ke bina `#` dhoondhne se `Roll #7` jaisi real lines bhi chali jaati hain. `^#` indented notes chhod deta hai, aur `^$` spaces ya tabs wali lines chhod deta hai.

**Shuruaat anchor karo, blanks chhodo, phir `-v` se ulta karo.**
