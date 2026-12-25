## Samasya

**Range ke kitne seconds me repeating loop ka ek message baj raha hai, ye gino.**

```text
Input    Output
3 3      4
3 2 4    4
2 12 3   12
3 14 2
5 30 3
```

Ek round 9 second ka hai. Message 3 round ke 5 second ke baad shuru hota hai, to seconds 6 se 9 tak bajta hai. Range 2 se 12 me sirf yahi pehla play aata hai, jo 4 deta hai.

## Samasya samjho

- `l` aur `r` seconds ke number hain, dono shaamil.
- Time 10^18 tak jaata hai, isliye 64-bit integers lo.
- Messages ka kram kabhi nahi badalta.

> **Note:** Second 1 se gino aur ghatao, tab sirf shuru se chalne wali ranges sambhalni padti hain.

## Hal tak pahuncho

### Example 1: message ke beech se shuru hoti range

Messages 2, 5 aur 1 second ke lo aur message 2 ke liye seconds 4 se 19 poochho. Round 8 ka hai. Pehle 19 seconds me 2 poore rounds (10 second) aur 3 second aur hain, jinme 1 message 2 ka hai: 11. Pehle 3 seconds me message 2 ka 1 hai. Jawab 11 - 1 = 10.

**Kyun ye example?** Range message shuru hone ke baad se chalti hai, to ek second ki galti bhi result badal deti hai.

### Brute force

Messages ek ek karke second r tak bajao. r 10^18 ke paas ho to ye kabhi khatam nahi hota.

### Optimal

`before[j]` round me message `j` se pehle lage seconds hain aur `P` round ki length. Pehle `x` seconds me `x // P` poore rounds hain, har ek `len[j]` deta hai. Aakhri `x % P` seconds `x % P - before[j]` dete hain, jo 0 se `len[j]` ke beech rakha jaata hai. Jawab `r` wala count minus `l - 1` wala count hai.

## Code likho

Input padho, `loopSeconds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:station-jingle-loop-seconds-he-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `l` wala count ghatana, ya adhoore round ki do limits me se ek bhool jaana.

**Range sawaal ko do prefix sawaalon me badlo, aur left wala l - 1 par lo.**
