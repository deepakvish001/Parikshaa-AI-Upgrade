## Samasya

**Wo blocks gino jin par pehla coolie ye khel jeetta hai.**

```text
Input     Output
4         3
1 2 3 1
```

10 blocks me se har ek ke liye `a[i] · (r − i)` jodo. 3 blocks me total odd hai.

## Samasya samjho

- `a[i]` khambhe `i` par suitcases ki ginti hai.
- Jump koi bhi odd lambai ka hai, aur `r` par rukta hai.
- Khel tab khatam hota hai jab har suitcase `r` par ho.

> **Note:** Jo suitcase `r` par nahi hai wo ek khambha hamesha chal sakta hai, to khel beech me nahi rukta.

## Hal tak pahuncho

### Example 1: teen khambhe

`1 1 0` aur poora block lo. Suitcases 2 aur 1 khambhe door hain, to total 3 hai. Raju 1 se jump kare to total 2 bachta hai, aur aage jo bhi ho, teen chaalein ya ek chaal hoti hai. Dono odd hain.

**Kyun ye example?** Players ke paas sach me chunav hai, phir bhi jeetne wala tay hai.

### Brute force

Har block ke liye dooriyan jodo. Ye karib n³ steps hai, aur thoda behtar n² bhi limit par 20 billion hai.

### Optimal

Har chaal total doori ko odd number se ghatati hai, to parity palatti hai, aur aakhri total 0 hai. Raju tabhi jeetta hai jab shuru ka total odd ho. Modulo 2 me sirf wo khambhe matter karte hain jo `r` se odd doori par hain aur jahan ginti odd hai. Ye `r` se doosri class (odd ya even number) ke khambhe hain. Har class ki prefix parity rakho aur alag value wale pichhle prefix gino.

## Code likho

Input padho, `countWins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porters-game-count-winning-blo-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: 32-bit counter lagana. Blocks karib 20 billion ho sakte hain.

**Agar har chaal parity palatti hai aur ant pata hai, to khel pehle hi tay hai.**
