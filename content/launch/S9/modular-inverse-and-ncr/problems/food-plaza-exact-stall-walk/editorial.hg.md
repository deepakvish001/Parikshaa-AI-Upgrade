## Samasya

**`(0, 0)` se `(A, B)` tak ki wo walks gino jo theek `t` plaza tiles par padti hain, modulo `1000000007`.**

```text
Input     Output
3 3       8
1 1 2 2
2
```

Plaza 3 by 3 farsh ka beech wala 2 by 2 block hai. Kul 20 walks me se 2 usse bachti hain, 2 ek tile se, aur 8 theek do tiles se guzarti hain.

## Samasya samjho

- Plaza poora rectangle hai jo farsh ke andar hai.
- `t` tiles ginta hai, to ek hi tile par ghusna aur nikalna `t = 1` hai.
- `t = 0` wali walks kabhi andar nahi jaati.

> **Note:** Monotone walk rectangle se nikalne ke baad wapas nahi aa sakti, isliye uske stalls ek lagataar tukda hote hain.

## Hal tak pahuncho

### Example 1: beech me ek stall

`A = B = 3` lo, `(1, 1)` par akela stall aur `t = 1`. `(1, 1)` tak 2 walks aati hain. Wahan se `(3, 3)` tak 6 walks hain. To 12 walks stall se guzarti hain aur baaki 8 bachti hain.

**Kyun ye example?** Ek tile me ghusna aur nikalna ek hi jagah hai, isliye ek entry wala idea aasaani se dikhta hai.

### Brute force

Har tile ke liye har stall ginti ki walks rakho. 10^5 by 10^5 matlab 10^10 tiles, bahut zyada.

### Optimal

Plaza tak pahunchne wali har walk ka ek pehla stall hota hai, left side par left se aakar, ya bottom side par neeche se aakar. Entry se `t`-wa stall `t - 1` steps door hai. Theek `t` ke liye walk ko ab bahar step lena hoga: top edge se upar ya right edge se right. In dono edges par itni door zyada se zyada ek tile hota hai. Andar aane, andar chalne aur bahar ke baad ke raaste guna karo. `t = 0` me sab walks se andar aane wali walks ghatao.

## Code likho

Input padho, `countWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:food-plaza-exact-stall-walk-run]]

Time complexity O(A + B + log MOD) hai aur extra space O(A + B) hai.

Aam galti: sirf `t`-we stall tak pahunchne wali walks ginna. Wo andar chalti reh kar aur stalls paar kar sakti hain.

**Pehli entry aur bahar wale step se gino.**
