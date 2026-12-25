## Samasya

**Har dher aur pichle batch size ke liye sabse chhota allowed jeetne wala batch batao.**

```text
Input   Output
2 4     1
1 2     2
2 0     -1
2 1     -1
3 0
4 1
```

1 ka dher 1 lekar jeetta hai. 2 ke dher se 1 lene par 1 parcel bachta hai jo doosre courier ke liye mana hai, to ye jitata hai.

## Samasya samjho

- `last` sirf is baari ke liye ek batch choices se hatata hai.
- `s` lene ke baad doosre courier ke saamne dher `y` hai aur `s` mana hai.
- `last` `0` bhi ho sakta hai, ya aisa number jo size hai hi nahi.

> **Note:** Ek hi dher wali do states ke winner alag ho sakte hain, to seedhi jeet table kaafi nahi.

## Hal tak pahuncho

### Example 1: extra state ka asar

Sizes 1 aur 3 lo. 1 ke dher ka ek hi jeetne wala batch hai, 1. To 2 ke dher se 1 lene par doosre courier ko 1 parcel milta hai aur 1 mana hai: wo haarta hai. 4 ke dher se 3 lene par 1 bachta hai aur 3 mana hai, to doosra courier phir bhi 1 lekar jeet jaata hai.

**Kyun ye example?** Isse dikhta hai ki wahi dher accha ya bura is par hai ki abhi kya liya gaya.

### Brute force

(dher, last) ki table bharo aur har cell me saare batch try karo. Ye lagbhag n * m * m, yaani 180 million hai, jo Python me bahut slow hai.

### Optimal

State (y, s) tab haarti hai jab y ka s ke siwa koi jeetne wala batch nahi. Kisi bhi s ke liye ye tay karne ko do jeetne wale batch kaafi hain: do ho to kam se kam ek s nahi hai. Isliye har dher ke sabse chhote aur doosre sabse chhote jeetne wale batch rakho, aur doosra milte hi scan roko. Query pehla lautati hai, agar wo `last` ke barabar ho to doosra.

## Code likho

Input padho, `bestBatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:batch-sizes-no-repeat-turns-run]]

Time complexity O(n * m + q) hai aur extra space O(n) hai.

Aam galti: sirf ek jeetne wala batch rakhna, ya niyam ke bina table banana.

**Jab ek chaal mana ho, to sabse acchi do yaad rakho.**
