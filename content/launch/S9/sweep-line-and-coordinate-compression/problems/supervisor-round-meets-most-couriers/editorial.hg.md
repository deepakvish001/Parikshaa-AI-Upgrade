## Samasya

**d minute ke round ke liye wo sabse pehla starting minute chuno jo sabse zyada couriers se mile.**

```text
Input   Output
3 8     3 3
2 5
6 8
10 12
```

d = 8 par pehle courier ke achhe starts 0 se 4, doosre ke 0 se 7 aur teesre ke 3 se 11 hain. Teeno ranges minute 3 aur 4 share karti hain, aur pehla 3 hai.

## Samasya samjho

- Courier `l_i r_i` `l_i` se `r_i` tak wait karta hai.
- `d` round ki lambai hai.
- Print hone wale do numbers ek ginti aur ek starting minute hain.

> **Note:** Starting minute negative nahi ho sakta, chahe usse pehle start karke bhi couriers mil jaate.

## Hal tak pahuncho

### Example 1: do stays ke beech chhota round

d = 3 aur stays (5, 6) aur (9, 12) lo. Pehle se starts 3 se 5 milte hain, doosre se 7 se 11. Koi start dono ranges me nahi, to jawab 1 courier hai, sabse pehle start 3 se.

**Kyun ye example?** Ranges paas aati hain par overlap nahi karti, to ye `l - d + 1` ka plus one check karta hai.

### Brute force

Start ke liye 0 aur har `l - d + 1` try karo aur har ek ke couriers gino. 40000 couriers par ye karib 1.6 billion checks hai.

### Optimal

Sawaal ulta karo: ek courier pakdo aur usse milne wale starts likho. Wo `l - d + 1` se `r - 1` tak ki range hai, 0 par kaati hui. Ab sabse zyada ranges ke andar wala pehla minute chahiye. Har range start par +1 aur `r` par -1 rakho, barabar minute par -1 pehle sort karo, aur pehli strictly badi ginti rakho.

## Code likho

Input padho, `bestRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:supervisor-round-meets-most-co-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: range ko `l - d` se shuru karna. Isse wo courier bhi gin liya jaata hai jo round khatam hote hi aata hai.

**Intervals se milne wali window, chaude intervals ke andar ek point ban jaati hai.**
