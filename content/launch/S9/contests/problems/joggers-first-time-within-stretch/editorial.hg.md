## Samasya

**Wo pehla pal batao jab sabse peeche se sabse aage wale pahalwan tak doori L se zyada na ho.**

```text
Input   Output
3 2     2.333333333
0 4
10 0
9 1
```

Spread 10 se shuru hota hai aur har second 4 metre ghatta hai. Time 2 ke aas paas aage ya peeche wala pahalwan badalta hai, girna dheema hota hai, aur time 7/3 par spread 2 hota hai.

## Samasya samjho

- Speed negative ho sakti hai.
- Pahalwan ek doosre ko paar karte hain, to leader aur aakhri wala badal sakte hain.
- Jawab poora number hona zaroori nahi.

> **Note:** Har position time me seedhi line hai. Lines ka maximum convex aur minimum concave hai, to unka farak convex hai.

## Hal tak pahuncho

### Example 1: ek spread jo beech me sabse chhota hai

Ek pahalwan 0 par speed 1 se aur doosra 10 par speed -1 se lo. Spread time 5 tak 10 - 2t hai aur uske baad 2t - 10. L = 4 ho to achhe times 3 se 7 tak hain.

**Kyun ye example?** Achhe times ek interval hain, aur sirf fit test karna time 7 ke baad galat ho jayega.

### Brute force

Har jodi ek time interval me kaafi paas hoti hai. Saare intervals intersect karo. Sabse bade size par ye arab se zyada jodiyan hain.

### Optimal

Convex function apne slope wali line se neeche nahi jata. To time t par, jab width w L se upar ho aur slope s 0 se kam, t + (w - L) / -s se pehle koi time fit nahi ho sakta. Wahan jump karo aur dobara dekho. Slope sabse aage wale ki speed minus sabse peeche wale ki speed hai. Width L se upar ho aur slope zero ya zyada ho, to spread ab kabhi chhota nahi hoga aur jawab -1 hai. Har jump curve ke zyada flat hisse me le jata hai, to thode hi jumps lagte hain. "Fit hai, ya slope negative nahi" par binary search bhi sahi hai.

## Code likho

Input padho, `gatherTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:joggers-first-time-within-stre-run]]

Time complexity O(n · k), k a small number of jumps hai aur extra space O(n) hai.

Aam galti: sirf fit par binary search karna, jo monotone nahi hai.

**Convex curve apne tangent ke upar rehta hai, to tangent ke saath neeche jaane se jawab paar nahi hota.**
