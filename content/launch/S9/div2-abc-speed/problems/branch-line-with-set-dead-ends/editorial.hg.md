## Samasya

**n stations ko ek network me jodo jisme theek L dead ends aur longest ride D ho, ya batao ki nahi ho sakta.**

```text
Input   Output
7 4 3   1 2
        2 3
        3 4
        4 5
        3 6
        6 7
```

Station 1 se 5 tak 4 tracks ki line hai. Station 6 aur 7, station 3 par ek branch banate hain.

## Samasya samjho

- `n - 1` tracks jo sab jodte hain wo tree banate hain, to kisi bhi do stations ke beech ek hi raasta hai.
- Dead end ke paas theek ek track hota hai.
- Longest ride tracks ginti hai, stations nahi.

> **Note:** D = 1 par sirf do stations possible hain.

## Hal tak pahuncho

### Example 1: odd longest ride

n = 9, D = 3, L = 5 lo. Line 1-2-3-4 me 4 stations lage aur 5 bache. Station 2 ki har branch me 3 // 2 = 1 station aa sakta hai. 5 stations ke liye sirf 3 branches mil rahi hain, to -1. L = 7 ho to 1 station wali 5 branches ban jaati hain.

**Kyun ye example?** Sirf ginti nahi, branch ki lambai ki limit bhi faisla karti hai.

### Brute force

n stations par har tree try karo. Aise n ki power n - 2 trees hote hain.

### Optimal

Har plan me D tracks ki ek ride hoti hai, to pehle wahi line banao. Baaki n - D - 1 stations branches ban kar latakte hain. Beech wale station se branch zyada se zyada D // 2 lambi ho sakti hai, warna lambi ride ban jaati hai. Har branch theek ek dead end jodti hai, to L - 2 branches hain. Har ek ko kam se kam ek station chahiye. To plan tabhi hai jab L - 2 ≤ n - D - 1 ≤ (L - 2) · (D // 2). Stations branches me barabar baanto.

## Code likho

Input padho, `buildLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:branch-line-with-set-dead-ends-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: branch ko D ka aadha upar round karke lambi hone dena. Odd D par do branch ends D + 1 door ho jaate hain.

**Pehle sabse lamba path fix karo, phir baaki sab rakho.**
