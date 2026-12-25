## Samasya

**Har sawaal ke liye t seconds baad player ki place aur wo kitni baar khada raha, ye nikalo.**

```text
Input   Output
5 4     3 1
1 7     1 0
4 3     1 1
5 5     2 2
2 10
```

5 places me player 1 chaar seconds right chalta hai, paanchve me place 5 par rukta hai aur saat seconds baad place 3 par hai. To line `3 1` hai.

## Samasya samjho

- `p` player ko us place se batata hai jahan wo pehli seeti se pehle khada tha.
- Player tabhi jagah badalta hai jab uska partner ho, aur partner is par tay hota hai ki second odd hai ya even.
- `t` 10^18 tak ho sakta hai, to jawab ka doosra number bhi utna bada ho sakta hai.

> **Note:** Player line ke beech me kabhi nahi palatta. Ek taraf chalna shuru kiya to agla pair use aage hi le jaata hai.

## Hal tak pahuncho

### Example 1: 4 players ki line

`n = 4` lo aur place 3 wale player ko follow karo. Second 1 par wo 4 par jaata hai. Second 2 par koi partner nahi, to rukta hai. Phir 3, 2, 1 jaata hai, 1 par ek second rukta hai, aur dobara right chalta hai. Poora round 8 seconds ka hai.

**Kyun ye example?** Isme dono ends aur dono rukna dikhte hain, to `2n` steps ka circle saaf ho jaata hai.

### Brute force

Har second simulate karo. Ek sawaal me `t` steps lagte hain aur `t` 10^18 tak hai, to ek sawaal bhi khatam nahi hota.

### Optimal

Odd place wala player right ko shuru karta hai aur circle me `p-1` steps andar hai. Even place wala left ko shuru karta hai aur `2n-p` steps andar hai. `t` jodo aur result ka modulo `2n` lo. Step `n` se chhota ho to place `step+1`, warna place `2n-step`. Wo theek tab rukta hai jab `n` ke multiple par pahunchta hai, to start aur end ke beech `n` ke multiples gino.

## Code likho

Input padho, `drillSpot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kho-kho-swap-drill-after-the-w-run]]

Time complexity O(1) for each question hai aur extra space O(1) hai.

Aam galti: rukne ke liye `t // n` lagana, jo ye bhool jaata hai ki player kahan se chala tha.

**Ends par palatne wali chaal asal me circle par seedhi chaal hai.**
