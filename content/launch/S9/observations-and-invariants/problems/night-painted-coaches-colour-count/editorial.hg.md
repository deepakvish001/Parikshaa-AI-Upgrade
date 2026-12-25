## Samasya

**Har raat teen guni hone wali train me position L aur R ke beech ek colour ke coach gino.**

```text
Input   Output
2       2
1 8 G   3
3 7 B
```

Train R G B G B R B R G se shuru hoti hai. 1..8 me hare coach 2 aur 4 hain. 3..7 me neele coach 3, 5 aur 7 hain.

## Samasya samjho

- Train ka aage wala hissa kabhi nahi badalta, to har position ka colour hamesha wahi hai.
- R aur L 10^18 tak ho sakte hain, to train banayi nahi ja sakti.
- Colour R ka matlab laal hai, right end nahi.

> **Note:** Coach 0 se number karo. Base 3 me aakhri digit batata hai ki pehli raat coach teen copies me se kis me hai.

## Hal tak pahuncho

### Example 1: coach 7 tak ginna

Pehle 7 coach me hare gino. Coach 1-3 aur 4-6 se ek-ek hara, yaani 2. Coach 7 position 6 hai, base 3 me 20. Digit sum 2 hai, to wo neela hai. Ginti 2 hi rehti hai.

**Kyun ye example?** Isme dono hisse lagte hain: poore groups aur bacha hua coach.

### Brute force

Train banao aur gino. 10^18 coach ki train kisi memory me nahi aati.

### Optimal

Position 0 se lo to colour base-3 digits ke sum ka modulo 3 hai, kyunki har raat aage ek digit 0, 1 ya 2 judta hai aur colour utna hi shift hota hai. Phir positions `3m, 3m+1, 3m+2` me 0, 1, 2 ka farak hai, to har aligned group me saare colour hain. Pehle `m` coach ki ginti `m // 3` hai, plus bache hue zyada se zyada do ka check. Jawab R tak ki ginti minus L−1 tak ki ginti hai.

## Code likho

Input padho, `coachCount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-painted-coaches-colour-c-run]]

Time complexity O(log R) per query hai aur extra space O(1) hai.

Aam galti: ye maanna ki koi bhi teen padosi teen alag colour ke hain. Coach 2, 3, 4 hare, neele, hare hain.

**Chhote cases se block ka structure dikhta hai; uske baad bas kinaron par kaam bachta hai.**
