## Samasya

**Second half me zyada se zyada kitne lead swaps ho sakte hain, ye batao.**

```text
Input     Output
3         4
3 1 7 7   0
5 4 9 5   1
2 0 2 8
```

p = 3 aur dono final 7 hon to har swap zaroori score ko ek point badhata hai: 4, 5, 6, 7. To 4 swaps aa jaate hain. Baaki do matches 0 aur 1 dete hain.

## Samasya samjho

- Half shuru hote waqt Red p par aage hai, to pehle swap ke liye Blue ko p + 1 ya zyada chahiye.
- Har agle swap me doosri team ko current leader se kam se kam ek point upar jaana hota hai.
- Points bade ya chhote jumps me aa sakte hain, to team apne bache points end me daal sakti hai.

> **Note:** q se jawab nahi badalta, kyunki Blue ko har haal me p paar karna hai.

## Hal tak pahuncho

### Example 1: Blue ke paas bahut points hain

p = 2, q = 0, a = 4 aur b = 9 lo. Swaps: 2-3, 4-3, 4-9. Red 9 paar nahi kar sakta, to 3 swaps hain. Yahan min(a - p, b - p) sirf 2 hai.

**Kyun ye example?** Isse dikhta hai ki aakhri swap us team ka ho sakta hai jiske paas points bache hain.

### Brute force

Har score se har agla step aazmao aur pichhla leader yaad rakho. Scores sau crore tak hain, to ye namumkin hai.

### Optimal

c-ve swap ke naye leader ke kam se kam p + c points hain aur purane ke p + c - 1, aur itne chhote steps se ye mil jaata hai. Odd c ke baad Blue aage hai, even c ke baad Red. u = a - p aur v = b - p lo: odd c zyada se zyada min(v, u + 1), even c zyada se zyada min(u, v + 1).

## Code likho

Input padho, `maxSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lead-swaps-in-second-half-run]]

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: dono teams ke liye ek hi formula lagana aur bhoolna ki odd aur even ginti me aakhri leader alag hota hai.

**Har overtake ki kam se kam keemat nikalo, phir dekho aakhri keemat kaun chukata hai.**
