## Samasya

**n seconds baad trolley ka mark batao, jo even mark se east aur odd mark se west i·i jaati hai.**

```text
Input   Output
3       -7
0 6     15
3 3     6
-2 8
```

Mark 0 se positions 1, -3, -12, 4, 29, -7 hain. 3 se 2, 6, 15. -2 se do blocks 6 dete hain.

## Samasya samjho

- Disha har second dobara us waqt ke mark se tay hoti hai.
- Second i ka step i·i hai, isliye beech me trolley bahut door ja sakti hai.
- n = 0 ho to jawab x hai.

> **Note:** Mark 0 se pehle 12 seconds ki table me second 4 par 4, second 8 par 8 aur second 12 par 12 dikhta hai.

## Hal tak pahuncho

### Example 1: odd mark se ek block

Mark 1 se shuru karo. Second 1: odd, west 1 jaakar 0. Second 2: even, east 4 jaakar 4. Second 3: even, east 9 jaakar 13. Second 4: odd, west 16 jaakar -3. Block ne trolley ko 1 se -3 kiya, yaani -4 ka badlav.

**Kyun ye example?** Isse odd wala case dikhta hai. Even mark se wahi block +4 khiskata hai.

### Brute force

Saare n seconds chalo. n = 10^9 aur 10^4 trolleys par ye lagbhag 10^13 steps hain.

### Optimal

Block ke shuru ka mark even maano. Moves hain +i², −(i+1)², −(i+2)², +(i+3)², kyunki odd square parity palatta hai aur even square nahi. Har i ke liye inka jod 4 hai. Odd mark se saare sign ulte hote hain aur jod −4 hai. Block ke baad parity wahi rehti hai, to `n // 4` blocks kood jao aur aakhri `n mod 4` seconds chalo.

## Code likho

Input padho, `trolleyMark` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:luggage-trolley-even-east-run]]

Time complexity O(1) per trolley hai aur extra space O(1) hai.

Aam galti: C++ ya Java me odd ke liye `v % 2 == 1` check karna, jo negative odd marks chhod deta hai.

**Chhote cases ki table banao; har kuch steps me tay badlav ho to lambi chaal ek multiplication ban jaati hai.**
