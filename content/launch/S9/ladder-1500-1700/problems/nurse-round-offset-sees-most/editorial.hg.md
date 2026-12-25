## Samasya

**Repeat hone wale rounds ka wo start chuno jo sabse zyada patients se mile, aur aise starts gino.**

```text
Input   Output
3 10    2 2
3 5
14 16
8 11
```

Teeno patients x ko 3 se 5, 4 se 6, aur circle par ghoom kar 8 se 1 tak allow karte hain. Sirf 4 aur 5 par do ka overlap hai.

## Samasya samjho

- Jaagne ke time ke dono sire gine jaate hain.
- Rounds har P minute par dohraye jaate hain.
- Doosra number x ki values ginta hai, events nahi.

> **Note:** P ek billion ho sakta hai, to x ki list nahi ban sakti.

## Hal tak pahuncho

### Example 1: kone ke paar

P barabar 10 par, 8 se 12 tak jaaga patient x = 8, 9, 0, 1, 2 deta hai. 19 se 21 wala patient x = 9, 0, 1 deta hai. 9, 0 aur 1 par dono milte hain, to answer 2 3 hai.

**Kyun ye example?** Dono hisse 9 se ghoom kar 0 par aate hain, jise saada interval sweep galat karta hai.

### Brute force

Har x try karke har patient test karo. Ye P guna n hai, 4 guna das ki power 13 tak.

### Optimal

Round patient `i` se tabhi milta hai jab `x` modulo `P` me `l` se `r` ke kisi minute ke barabar ho. Minutes `P` ya zyada hon to har `x` chalta hai. Warna sahi values circle par `l mod P` se `r mod P` tak hain, yaani ek range, ya `P - 1` paar kare to do. +1 aur −1 events banao, sort karo, aur 0 se `P` tak sweep karo. Do events ke beech har tukde ka ek count hai. Sabse bada count rakho aur usi count wale tukdon ki lengths jodo.

## Code likho

Input padho, `bestOffset` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nurse-round-offset-sees-most-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: lengths ki jagah events ginna, ya ghoomi range ke sire ulat dena.

**Dohrane wala schedule time ko circle bana deta hai.**
