## Samasya

**Track par sabse kam athletes wala sabse pehla second aur wo ginti nikaalo.**

```text
Input   Output
4 12    11 0
1 4
1 6
3 8
8 10
```

Ranges 1 se 10 tak har second ko dhakti hain, aur seconds 11 aur 12 me koi nahi. Sabse pehla 11 hai, ginti 0.

## Samasya samjho

- Athlete l aur r dono seconds me track par hota hai.
- Jawab ek pair hai: pehle second, phir ginti.
- T 10^9 tak hai, to seconds ek ek karke nahi gine jaa sakte.

> **Note:** Ginti tabhi girti hai jab koi jaata hai, to sabse pehla best second 1 hai ya kisi end ke theek baad.

## Hal tak pahuncho

### Example 1: ek busy shuruaat jo ek baar saaf hoti hai

T = 9 aur ranges 1 se 5 aur 4 se 9 lo. Candidates hain second 1 jahan ek athlete hai aur second 6 jahan ek athlete hai. Second 10 bahar hai. Tie pehle wale ko jaati hai, to jawab second 1, ginti 1.

**Kyun ye example?** Isse dikhta hai ki second 1 check karna zaroori hai aur T ke baad kuchh use nahi kar sakte.

### Brute force

1 se T tak har second me athletes gino. T 10^9 tak ho to bahut zyada time lagta hai.

### Optimal

Starts aur ends ko alag alag sort karo. Har candidate second ke liye badhte order me, ek pointer un starts par chalao jo second se bade nahi, aur doosra un ends par jo us se chhote hain. Unka fark ginti hai. Pehla sabse chhota rakho.

## Code likho

Input padho, `quietSecond` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:whistle-when-the-track-is-empt-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Second 1 bhool jana, ya T ke aage wale r + 1 ko le lena.

**Intervals par minimum range ki shuruaat par ya kisi interval ke theek baad hi shuru ho sakta hai.**
