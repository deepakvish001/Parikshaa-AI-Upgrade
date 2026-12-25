## Samasya

**Tree par do timed safar me wo pehla pal nikalo jab trains ek hi jagah hon.**

```text
Input     Output
5 4       3
1 2       2
2 3       -1
3 4       0
2 5
1 4 4 1
1 4 5 4
1 2 3 4
3 3 3 1
```

Sawaal 1 me wo 3 doori se ek doosre ki taraf chalti hain, to minute 1.5 par milti hain aur print 3 hota hai.

## Samasya samjho

- Dono trains ek speed se chalti hain aur saath shuru hoti hain.
- Mulaqat track ke beech me bhi ho sakti hai.
- Pahunchne ke baad train hat jaati hai.

> **Note:** Station saanjha hona zaroori hai par kaafi nahi: time bhi milne chahiye.

## Hal tak pahuncho

### Example 1: baal baal bachna

Line 1-2-3-4-5 par A 1 se 5 aur B 3 se 1 jaati hai. A minute 2 par station 3 pahunchti hai jabki B wahan se minute 0 par nikli. 1 se 3 tak aamne-saamne hain, p = 2, q = 0 aur L = 2, to minute 1 par station 2 par milti hain.

**Kyun ye example?** Isse dikhta hai ki mulaqat saanjhe hisse ke kisi sire par hona zaroori nahi.

### Brute force

Dono raaste likho aur har aadhe minute par jagah milao. Random chhote trees aur har tarah ke sawaal ka yahi checker hai.

### Optimal

Do tree paths ka saanjha hissa ek path hota hai. Uske sire `c` aur `d` ka a–b par projection hain, har ek teen lowest common ancestors me sabse gehra. Saanjha tabhi hai jab projection c–d par ho. `p`, `r` A ke x, y par time hain aur `q` B ka x par. `p ≤ r` ho to dono ek disha me hain aur `p = q` par hi milte hain. Warna L = p - r tracks par aamne-saamne hain, aur 0 ≤ p - q ≤ 2L ho to p + q ke aadhe par milte hain.

## Code likho

Input padho, `meetings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-trains-first-meeting-on-tr-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: raaste cross hote hi haan bol dena.

**Do paths ko unke saanjhe hisse tak kaato, phir seedhi line par socho.**
