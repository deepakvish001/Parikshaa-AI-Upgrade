## Samasya

**File mein kitne naam hain, aur pehla aur aakhri naam saaf karke capital mein kya hain?**

```text
Input        Output
asha   rao   3
Vivek Nair   ASHA RAO
meena das    MEENA DAS
```

Register mein teen lines hain, isliye ginti `3` hai. Pehli line extra spaces sikudne ke baad `ASHA RAO` banti hai; aakhri hai `MEENA DAS`.

## Samasya samjho

- Ginti lines ki hai, words ki nahi.
- Naam mein chaude gaps ho sakte hain; words ke beech sirf ek space rehna chahiye.

> **Note:** file path se di gayi hai, isliye use teen baar padh sakte hain.

## Hal tak pahuncho

### Example 1: chhota register

Lines `om  puri`, `lata` aur `ved   vyas` lo. `wc -l < "$1"` se `3` print hota hai. `head -n 1` deta hai `om  puri`; `tr -s ' '` use `om puri` banata hai, aur `tr 'a-z' 'A-Z'` use `OM PURI` banata hai. `tail -n 1` teesri line deta hai, jo aakhir mein `VED VYAS` ban jaati hai.

**Kyun ye example?** gaps ki chaudai alag hai, aur beech wali line output mein nahi aani chahiye.

### Brute force

`while` loop mein har line padho, pehli aur sabse nayi line yaad rakho aur counter badhao. Ye sahi hai, par kai lines ka code hai aur badi file par slow hai, jabki teen bane banaye commands ye kaam kar dete hain.

### Optimal

`wc -l` lines ginta hai. File ko naam se doge to wo number ke baad naam bhi print karta hai, isliye file ko `<` se andar bhejo. `head -n 1` pehli line leta hai aur `tail -n 1` aakhri. `|` ek command ka output agle mein bhejta hai. `tr -s ' '` spaces ke har jhund ko ek space bana deta hai, aur `tr 'a-z' 'A-Z'` chhote letters ko capital karta hai.

## Code likho

Input padho, `report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(1) hai.

Aam galti: `wc -l "$1"` likhna. Tab output mein file ka path bhi aa jaata hai, aur judge ko ek extra word dikhta hai.

**Pipes se jude chhote commands poore loop ka kaam kar dete hain.**
