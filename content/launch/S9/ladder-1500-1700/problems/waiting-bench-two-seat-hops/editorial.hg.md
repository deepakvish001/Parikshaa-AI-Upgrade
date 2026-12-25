## Samasya

**Kam se kam two-seat moves me bench `s` ko bench `t` banao, ya batao ki nahi ho sakta.**

```text
Input        Output
AB.O.A....   6
..AB...O.A
```

A seat 0 se seat 2 jaata hai (1 move) aur B seat 1 se seat 3 (1 move). O seat 3 se seat 7 aur doosra A seat 5 se seat 9 jaata hai, har ek 2 moves. Total 6 hai.

## Samasya samjho

- Is explanation me seats 0 se numbered hain.
- Patient doosre ke upar se nikal sakta hai, par sirf ek seat ke upar se.
- Same group ke do patient ek doosre ki jagah le sakte hain.

> **Note:** Move kabhi seat number ki parity nahi badalta. Isliye even aur odd seats kabhi nahi milte.

## Hal tak pahuncho

### Example 1: even seats par do patient

s = A.B.. aur t = ..A.B lo. s ki even seats A, B padhti hain aur t ki bhi A, B. A 0 se 2 jaata hai, B 2 se 4, har ek ka 1 move, kul 2 moves.

**Kyun ye example?** Order match karta hai, to dono seedha right khisak sakte hain, right wala pehle.

### Brute force

Har bench state par breadth first search chalao. States exponentially badhti hain, to ye sirf chhoti bench par chalta hai.

### Optimal

Sirf even seats dekho. Wahan move matlab khali padosi par ek step, to patients ek doosre ko paar nahi kar sakte. s aur t me letters same padhne chahiye. Phir k-th patient k-th jagah jaata hai, aur har move 2 seat chalta hai, to distance ka aadha jodo. Odd seats ke liye bhi yahi karo.

## Code likho

Input padho, `fewestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:waiting-bench-two-seat-hops-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf har group ke patients ki ginti milaana. Order bhi matter karta hai.

**Poochho ki move kya badal nahi sakta, phir wahi check karo.**
