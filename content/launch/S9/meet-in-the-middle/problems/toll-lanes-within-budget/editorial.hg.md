## Samasya

**Wo right ya down routes gino jinka kul toll zyada se zyada `B` hai.**

```text
Input    Output
3 3 12   4
1 2 3
4 5 1
2 1 3
```

3 by 3 grid me 6 routes hain. Ek ek karke check karne par chaar ka kharch 12 ya kam hai.

## Samasya samjho

- Route me hamesha `h + w - 2` steps hote hain.
- Tolls bahut bade hain, to kharch se index wali table nahi ban sakti.
- Route ka har chauraaha ek hi baar pay hota hai, beech wala bhi.

> **Note:** Ginti 35 billion se upar ja sakti hai, isliye 64-bit number me rakho.

## Hal tak pahuncho

### Example 1: do by teen ka grid

Rows `2 1 4` aur `3 5 1` aur `B = 9` lo. 3 routes hain. 1 step ke baad route 1 wale ya 3 wale cell par hota hai. Pehle aadhe 3 aur 5 ke hain. 1 wale cell se doosre aadhe 4+1 = 5 aur 5+1 = 6 ke hain. 3 wale cell se ek hi doosra aadha 6 ka hai. Totals 8, 9 aur 11 hain, to 2 routes fit hote hain.

**Kyun ye example?** Isse dikhta hai ki routes beech wale cell se group hote hain, aur alag cells ke aadhe kabhi nahi judte.

### Brute force

Har route chalo. 20 by 20 grid me karib 35 billion routes hain.

### Optimal

Har route ko aadhe steps ke baad roko. Tab wo ek anti-diagonal par khada hai, aur uske theek ek cell se guzarta hai, isliye kuch do baar nahi gina jaata. Upar-baayein kone se har cell tak pahunchne ke saare kharche rakho. Neeche-daayein kone se bache hisse ke kharche rakho, us cell ko chhodkar. Har taraf zyada se zyada 524288 entries hain. Har beech wale cell par dono lists sort karo aur two pointers se `B` tak ke sum wali jodiyan gino.

## Code likho

Input padho, `countRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toll-lanes-within-budget-run]]

Time complexity O(2^((h+w)/2) · (h+w)) hai aur extra space O(2^((h+w)/2)) hai.

Aam galti: Alag cells par khatam hone wale aadhon ko jodna, ya beech ka toll do baar dena.

**Grid me har path ka beech ek chhoti line par padta hai, isliye wahin se kaato.**
