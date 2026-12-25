## Samasya

**Batao ki kitne picks hote hain aur aakhir me balances kya hain.**

```text
Input    Output
3        2 1 2 1
2 -3 4
```

`2 -3 4` ke running totals `0 2 -1 3` hain. Ulte kram wale jode (0, -1) aur (2, -1) hain, to 2 picks. Sorted totals `-1 0 2 3` ke differences `1 2 1` hain.

## Samasya samjho

- Counter tabhi chuna jaata hai jab uska balance strictly negative ho.
- Negative balance matlab aisa running total jo apne pehle wale se neeche hai.
- Jawab me `n + 1` numbers hain, aur picks ki ginti 2 billion paar kar sakti hai.

> **Note:** Statement vaada karta hai ki picks ka kram maayne nahi rakhta. Running totals dikhate hain ki kyon.

## Hal tak pahuncho

### Example 1: do laal counters

`-2 -1` lo. Totals `0 -2 -3` hain. Teeno jode ulte kram me hain, to 3 picks. Sorted totals `-3 -2 0` se balances `1 2` milte hain.

**Kyun ye example?** Ek laal counter theek karne se doosra laal ho sakta hai, isliye shuru ke laal counters ginna kaafi nahi.

### Brute force

Niyam baar baar lagao. 70000 laal counters par picks billions ya usse bhi bahut zyada hote hain, to ye samay me kabhi poora nahi hota.

### Optimal

Aage 0 lagakar running totals likho. Beech ka pick do padosi totals ko badalta hai aur baaki ko chhod deta hai. Sire ka pick bhi yahi karta hai, bas sab totals me ek hi number jud jaata hai, jisse koi balance nahi badalta. Pick tabhi hota hai jab dono totals ulte kram me hon, to wo theek ek inversion hataata hai. Totals sorted hote hi rukta hai. Isliye inversions gino (counts ke tree ya merge sort se), phir sort karo.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:red-counters-settle-their-acco-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: pehle counter se pehle wala total 0 chhod dena. Pehla counter usi 0 ke muqable laal hota hai.

**Jab koi operation padosiyon ko ajeeb tarah badle, to dekho ki wo running totals par kya karta hai.**
