## Samasya

**Belt ko kam se kam L strips wale aur bina dohri medicine wale cartons me kaatne ke tareeke gino.**

```text
Input         Output
6 2           3
1 2 3 1 2 4
```

Medicines 1 2 3 1 2 4 aur L barabar 2 par teen packings hain. Jis carton me dono 1 aayein wo mana hai.

## Samasya samjho

- Cartons belt order ke blocks hain.
- Carton me kam se kam L strips chahiye.
- Ginti modulo 1000000007 print hoti hai.

> **Note:** Pehle hua repeat baad ki strips ko bhi rokta rehta hai.

## Hal tak pahuncho

### Example 1: beech ka repeat

1 2 2 3 1 4 aur L barabar 1 lo. Koi carton dono 2 nahi rakh sakta, to unke beech hamesha cut hai. Baayein hisse 1 2 ki 2 packings hain. Daayein hisse 2 3 1 4 me sab medicines alag hain, to 8 packings. Total 16.

**Kyun ye example?** Beech ka repeat problem ko do hisson me baant deta hai, aur us cut ki wajah se dono 1 kabhi nahi milte.

### Brute force

Cuts ke saare sets try karo. Wo do ki power n minus 1 hote hain.

### Optimal

`ways[i]` pehli `i` strips ki ginti maano. Aakhri carton strips `j+1` se `i` hai. `j ≤ i - L` ho to wo kaafi lamba hai. Usme repeat nahi agar `j` kam se kam `low` ho, yaani `i` tak dobara aayi kisi bhi medicine ki sabse badi pichli position. Strip `i` aaye to `low` ko uski medicine ki pichli jagah tak badhao. Phir `ways[i]` `low` se `i - L` tak `ways` ka sum hai, prefix sums se.

## Code likho

Input padho, `countPackings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:medicine-cartons-without-repea-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `low` sirf current medicine se set karna, jisse wo peeche chala jaata hai.

**Jab sahi starts ek aisi range banayein jo sirf daayein khisakti hai, to prefix sums DP poora kar dete hain.**
