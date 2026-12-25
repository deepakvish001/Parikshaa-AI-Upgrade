## Samasya

**Sirf seconds dikhane wali stopwatch se poori daud ka time wapas nikaalo.**

```text
Input         Output
4 30          144
35 12 50 24
```

Display 35, 12, 50, 24 aur kam se kam 30 seconds ke laps se laps 35, 37, 38 aur 34 tay ho jaate hain, jinka jod 144 hai.

## Samasya samjho

- `shown[i]` ab tak ka total time hai, jisme se poore minutes hata diye gaye hain.
- Ek lap `m` se `m + 59` tak hota hai, yaani lagataar 60 lambaiyan.
- Total lagbhag 10^11 tak jaa sakta hai, isliye 64 bits chahiye.

> **Note:** Lagataar 60 lambaiyon me har remainder modulo 60 theek ek baar aata hai, isliye har lap tay hai.

## Hal tak pahuncho

### Example 1: teen laps jo har ek minute se lambe hain

m = 70 aur display 15, 25, 40 lo. Pehle lap ka remainder 15 hai, aur 70 se 129 me aisi ek hi lambai 75 hai. Doosre ka remainder 10 hai, to wo 70 hai. Teesre ka remainder 15 hai, to 75. Total 220 hua.

**Kyun ye example?** Yahan har lap minute se lamba hai, isliye ek minute jodna ya seedha difference lena, dono galat jawab dete hain.

### Brute force

Har lap ke liye m se m + 59 tak har lambai try karo aur display se milne wali rakho. Sahi hai aur har lap par 60 checks lagte hain, par ek seedha formula bhi hai.

### Optimal

Lap m plus 0 se 59 tak ka extra hai. Extra modulo 60 me naya - purana - m ke barabar hona chahiye. Wo remainder lo, non-negative banao (C++ aur Java me `%` negative bhi de sakta hai), m jodo, aur total me daal do.

## Code likho

Input padho, `totalTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stopwatch-shows-only-the-secon-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: Seedha difference lekar sirf ek baar 60 jodna, ya total `int` me rakhna.

**60 lambaiyon ki range aur modulo 60 ka remainder theek ek value chunte hain.**
