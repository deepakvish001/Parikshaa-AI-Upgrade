## Samasya

**Do padosiyon ko ek-ek roti dekar kam se kam servings me saari thaliyan barabar karo.**

```text
Input         Output
6             4
3 1 1 1 1 3
```

Pahalwan 2 aur 3 ko do servings aur pahalwan 4 aur 5 ko do servings beech ki chaar thaliyon ko 1 se 3 kar deti hain. Sire wali thaliyon me pehle se 3 hain.

## Samasya samjho

- Har serving do padosiyon ko chhooti hai.
- Aakhri roti ki ginti hum khud chun sakte hain.
- Servings ka kram matter nahi karta, sirf har jodi ko kitni mili.

> **Note:** Har serving kul 2 roti jodti hai, isliye tay aakhri ginti ke liye servings ki sankhya pehle se tay hai. Kam servings matlab sabse chhoti aakhri ginti.

## Hal tak pahuncho

### Example 1: ek line jisme kinare neeche hain

Thaliyan 1, 3, 1, 3 aur aakhri ginti T lo. Pehli jodi ko T - 1 chahiye. Doosri ko T - 3 - (T - 1), yaani -2. Ye negative hai, to koi T kaam nahi karta aur jawab -1 hai.

**Kyun ye example?** T par na tikne wali ek negative jodi poori line ko rok dene ke liye kaafi hai.

### Brute force

Thaliyon ki saari lines par ek ek serving karke search karo. Chhote input par sahi hai, par n ke das tak pahunchne se pehle hi lines ki ginti phat jati hai.

### Optimal

Pahalwan 1 tak sirf jodi 1 pahunchti hai, to us jodi ko `T - rotis[1]` milta hai. Phir pahalwan 2 jodi 2 ko tay karta hai, aur aage bhi. Jodi i ko odd i par `T - s` aur even i par `-s` milta hai, jahan `s = rotis[i] - s`, pichle `s` se. Isliye even jodiyon ko har T ke liye `s <= 0` chahiye. Odd jodiyon ko `T >= s` chahiye. Aakhri thali ek equation deti hai: even n par T cancel ho jata hai, to alternating sum milna chahiye aur sabse chhota allowed T lete hain; odd n par T bilkul tay ho jata hai. Ginti 64 bits me jodo.

## Code likho

Input padho, `fewestServings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:equal-rotis-neighbour-servings-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: ye bhoolna ki jawab 10^13 ke aas paas ho sakta hai, ya kisi jodi ki ginti negative ho sakti hai.

**Jab har operation padosiyon ko chhoota hai, to pehla element sab kuch tay kar deta hai.**
