## Samasya

**Wo lever settings gino jo code `s` ko code `t` banati hain.**

```text
Input     Output
4 7 17    2
7 4 1 3
5 4 4 7
```

4 stations ki 16 settings hain. Unme se sirf do 17 par khatam hoti hain: add, add, mix, mix aur add, mix, mix, add.

## Samasya samjho

- Stations ka order matter karta hai, isliye ye subset chunkar jodne wala sawal nahi hai.
- Har station ko apne do actions me se theek ek lagana hai.
- Do settings alag gini jaati hain, chahe unke beech ke codes same hon.

> **Note:** Dono actions ulte ho sakte hain, isi se `t` se doosri search mumkin hai.

## Hal tak pahuncho

### Example 1: do stations, dono taraf se

`s = 1`, `t = 6`, `a = 2, 3` aur `b = 4, 7` lo. Station 1 se aage 3 (add) ya 5 (mix) milta hai. 6 se station 2 ko ulta karo to 3 (add ulta) ya 1 (mix ulta) milta hai. Code 3 dono taraf ek baar hai, to theek 1 setting hai.

**Kyun ye example?** Dono aadhon ke beech sirf beech wala code common hai.

### Brute force

`s` se saari settings chalao. 34 stations me karib 17 billion settings hain, jo bahut slow hai.

### Optimal

Line ko beech se kaato. Pehla aadha `s` se zyada se zyada 131072 codes banata hai. Doosre aadhe ke liye `t` se shuru karo aur stations ko aakhri se pehle tak ulta karo: `a_i` ko modulo `2^30` me ghatao, ya `b_i` se XOR karo. Setting tabhi sahi hai jab dono taraf ek hi beech wale code par milein. Har peeche wale code ke liye gino ki use kitni aage wali settings ne banaya.

## Code likho

Input padho, `countSettings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sorting-line-stamp-codes-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: Doosre aadhe ko galat order me ulta karna, ya sirf codes ka set rakhna aur ye bhool jaana ki har code kitni settings se bana.

**Agar har step ulta ho sakta hai, to dono siron se search karo aur beech me milo.**
