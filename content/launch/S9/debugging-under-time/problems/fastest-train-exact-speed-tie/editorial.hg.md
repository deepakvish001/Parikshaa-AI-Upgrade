## Samasya

**Speeds ko exact compare karke sabse tez run aur us speed wale runs ki ginti nikalo.**

```text
Input   Output
4       1 2
120 2
150 3
180 3
200 4
```

Runs 60, 50, 60 aur 50 metre per second chalte hain. Top speed 60 hai, jo run 1 aur 3 ki hai, to jawab run 1 aur ginti 2 hai.

## Samasya samjho

- Speed ek fraction hai, round kiya number nahi.
- Barabar speeds bahut alag numbers se likhi ja sakti hain, jaise `2 4` aur `500 1000`.
- Jawab top speed wala pehla run hai, saath me un runs ki ginti.

> **Note:** 10^9 tak ke numbers me do speeds ka farq 17 decimal jagah ke baad aa sakta hai.

## Hal tak pahuncho

### Example 1: chhupi hui barabari

Runs lo: 3 second me 8 metre, 5 me 13 aur 6 me 16. Run 2 ko run 1 se compare karo: 13·3 = 39 aur 8·5 = 40, to run 2 dheema hai. Run 3 ko run 1 se: 16·3 = 48 aur 8·6 = 48, to barabar. Jawab run 1 aur ginti 2.

**Kyun ye example?** Integer division teeno runs ko barabar bata deta, aur isse dikhta hai ki cross multiplication aisa kyun nahi karta.

### Brute force

Har run ko exact fractions se baaki har run se compare karo. 40000 runs me jab zyaadatar barabar hon, to karib ek billion comparisons lagte hain.

### Optimal

Ab tak ka best run aur ek count rakho. Run `i` ke liye `dist[i] · secs[best]` ko `dist[best] · secs[i]` se compare karo. Left bada ho to naya best, count 1, aur barabar ho to count me 1 jodo. Dono products 10^18 tak jaate hain, jo 64 bits me aate hain par 32 me nahi.

## Code likho

Input padho, `fastestTrain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fastest-train-exact-speed-tie-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `double` me divide karke `==` lagana, ya do `int` values ko multiply karne ke baad bade type me rakhna.

**Fractions ko cross multiply karke compare karo, aur product ke liye kaafi bada type lo.**
