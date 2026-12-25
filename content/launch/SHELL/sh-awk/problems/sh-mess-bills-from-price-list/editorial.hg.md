## Samasya

**Har ordered item ko doosri file mein dekh kar har student ka bill jodo.**

```text
Input          Output
2 3            ravi 20 1
idli 10        meena 8 0
chai 8
ravi idli 2
meena chai 1
ravi dosa 1
```

Ravi ki idli 20 ki hai aur uska dosa listed nahi, isliye `20 1`. Meena ka `8 0`.

## Samasya samjho

- Pehli file lookup ki table hai; doosri file asli kaam hai.
- `in` poochta hai ki key hai ya nahi, value kuch bhi ho.
- Output ka order pehle order wale order jaisa hai.

> **Note:** `for (x in array)` loop keys ka koi order promise nahi karta, isliye apni numbered list rakho.

## Hal tak pahuncho

### Example 1: Do chai aur ek lassi

Price: tea 6. Orders: Sam tea 2, phir Sam lassi 1. Price file ki line `price["tea"] = 6` set karti hai. Pehla order Sam mein 12 jodta hai. Doosre mein lassi nahi milti, to Sam ki missing ginti 1 ho jaati hai. Ant mein `Sam 12 1` print hota hai.

**Kyun ye example?** Ek hi student ke liye lookup ke dono nateeje dikhte hain.

### Brute force

Har order ke liye price file par `grep` chalane se hazaron processes bante hain, jo shell mein bahut slow hai.

### Optimal

Pehle price file ko `price[item]` mein padho; baad wali line purani ko overwrite kar deti hai. Us file ko `FILENAME == ARGV[1]` se pehchano, kyunki pehli file khaali ho to `NR == FNR` doosri file ke liye bhi true hota hai. Har order par naya student list mein likho, phir total ya missing ginti badhao. Ant mein list se print karo.

## Code likho

Input padho, `bills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(p + q) hai aur extra space O(p + q) hai.

Aam galti: `if (price[$2])` likhne se free items gayab ho jaate hain, kyunki `0` false hai. Unknown item ki khaali entry bhi ban jaati hai.

**Ek file array mein rakho aur doosri ko uske saamne padho: yahi join hai.**
