## Samasya

**Wo direction lists gino jo robot ko theek `(X, Y)` par le jaayein.**

```text
Input   Output
3 2 0   4
2 1 1
```

Lambai 2 wala move east hi jaayega, aur do chhote moves chaar tareekon se cancel hote hain.

## Samasya samjho

- Saare moves use hote hain, aur unka order tay hai.
- Har move ke chaar choices hain, to kul `4^30` plans.
- Jawab lagbhag `10^18` tak ja sakta hai, isliye 64-bit numbers lo.

> **Note:** Coordinates bhi 32 bits se bahar jaate hain.

## Hal tak pahuncho

### Example 1: do moves diagonals par

Moves 3 aur 1 aur shelf `(2, 1)` lo. Tab `x + y = 3` aur `x - y = 1`. `x + y` ke signs 3 aur 1 se bante hain, to sirf +3 +1 = 4, +3 -1 = 2 ya unke negative mumkin hain, 3 kabhi nahi. Isliye 0 plans. Shelf `(3, 1)` ke liye `x + y = 4` (ek tareeka) aur `x - y = 2` (ek tareeka) chahiye, to 1 plan: east 3, phir north 1.

**Kyun ye example?** Isse dikhta hai ki har diagonal ke apne signs hain aur dono ginti bas guna hoti hain.

### Brute force

Har move ki chaaron directions try karo. Ye `4^30`, yaani karib `10^18` plans hain.

### Optimal

`u = x + y` aur `v = x - y` dekho. East dono me `+d` jodta hai, west dono me `-d`, north `u` me `+d` aur `v` me `-d`, aur south iska ulta. To chaar directions theek signs ki chaar jodiyan hain. `u` aur `v` ke signs ek doosre se azaad hain. Total `T` wale signs ginne ke liye dekho ki plus wale moves ka jod `(S + T) / 2` hona chahiye, jahan `S` saari lambaiyon ka jod hai. Ye 0 aur `S` ke beech poora number hona chahiye. Aise subsets 15-15 moves ke do aadhon se gino, phir dono ginti guna karo.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:robot-moves-reach-shelf-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: Aadhon me saare `4^15` points `(x, y)` rakhna, ya parity check bhool jaana.

**Jab ek choice do coordinates hilaati hai, to aise do naye coordinates dhoondo jo azaad hon.**
