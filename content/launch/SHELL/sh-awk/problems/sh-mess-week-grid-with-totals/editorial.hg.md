## Samasya

**Lambi ledger ko item by day table banao, row aur column totals ke saath.**

```text
Input         Output
2 3           item,mon,tue,plates,money
idli 10       dosa,-,2,2,60
dosa 30       idli,4,-,4,40
mon idli 5    TOTAL,4,2,6,100
tue dosa 2
mon idli -1
```

Monday ki do idli lines jud kar 4 banti hain; dosa ki Monday line nahi, isliye dash.

## Samasya samjho

- Days apne pehli baar aane ke order mein rehte hain.
- Items naam se sorted hote hain.
- Dash ka matlab koi line nahi, zero jod nahi.

> **Note:** POSIX awk mein `cell[i, j]` judi hui key wala ek hi array hai; `(i, j) in cell` us key ko banaye bina poochta hai.

## Hal tak pahuncho

### Example 1: Wapas aayi chai

Ledger: mon tea 6, mon tea -6, tue tea 1. Monday ka cell pehle 6, phir 0 hota hai, aur key maujood hai, isliye `0` print hota hai. Row `tea,0,1,1` aur uske baad money.

**Kyun ye example?** Ek zero dikhta hai jise dash nahi banna chahiye.

### Brute force

Har cell ke liye ledger dobara padhne ka matlab hai items guna days baar hazaron lines padhna.

### Optimal

Prices load karo, phir ek hi pass mein har line ko cell, item total, day total aur grand totals mein jodo, aur naye days list mein likho. `END` mein us list se header print karo, har item ki ek line banao aur `sort` mein bhejo. Pipe close karo: tabhi `sort` apni rows likhta hai, to total line unke neeche aati hai.

## Code likho

Input padho, `grid` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + e + items * days) hai aur extra space O(items * days) hai.

Aam galti: Dash chunne ke liye `if (cell[i, d])` check karna zero jod ko bhi chhupa deta hai.

**Poochho ki key hai ya nahi, ye nahi ki value true hai.**
