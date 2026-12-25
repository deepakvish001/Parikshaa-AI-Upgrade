## Samasya

**Junction ko parcels bhejne wale khel me jeetne wali pehli chaalein gino.**

```text
Input     Output
4         2
1 2 3
7 1 3 4
```

Odd depth wale station 2 aur 4 ka XOR 5 hai. Do chaalein ise 0 karti hain: station 4 se 3 parcels, ya station 3 se 3 parcels.

## Samasya samjho

- Ek chaal parcels ko station 1 ki taraf ek step bhejti hai.
- Station ya ginti alag ho to chaal alag hai.
- Station 1 ke parcels khel se bahar hain.

> **Note:** Station ki depth junction tak ke steps ki ginti hai. Har chaal kuch parcels ki depth ek se badalti hai.

## Hal tak pahuncho

### Example 1: junction ke neeche teen stations ki chain

Chain 1, 2, 3, 4 par counts 0, 2, 2, 0 lo. Sirf station 2 ki depth odd hai aur parcels hain, to XOR 2 hai. Station 2 ke dono parcels bhejna jeetta hai. Station 3 ko station 2 me 0 − 2 jodna padta, jo possible nahi. To 1 jeetne wali chaal hai.

**Kyun ye example?** Even depth se chaalein odd station me jodti hain, aur sirf use badha sakti hain.

### Brute force

Khel ki har position khojo. Parcels badhne par positions bahut tezi se badhti hain.

### Optimal

Saamne wala even depth se parcels bheje to wahi aage bhej do: odd counts waise hi rehte hain. To sirf odd depth ke counts matter karte hain, aur pehla clerk tab jeet sakta hai jab unka XOR `X` zero na ho. `b` parcels wale odd station se chaal jeetti hai agar wo `b ^ X` chhode. Even station se chaal jeetti hai agar uske parent par `b ^ X` ho jaaye, jahan `b` parent ka count hai. Dono me jaancho ki bheji ginti 1 se `a[v]` ke beech hai.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parcel-branch-line-winning-fir-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: even depth wali chaalein bhool jaana. Wo bhi jeetne wali ho sakti hain.

**Jin chaalon ka hamesha jawab hai wo khel tay nahi karti, phir bhi wo achhi pehli chaal ho sakti hain.**
