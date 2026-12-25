## Samasya

**Sabse kam swaps, aur phir teen ke sabse kam rotations se har clerk ko ghar pahunchao.**

```text
Input           Output
7               1 1
2 1 4 5 3 6 7
```

Cycles ki length 2, 3, 1 aur 1 hai. Ye odd arrangement hai, to ek swap chahiye. Wo jodi ko length 1 ke do cycles me todta hai. Phir teen wala cycle ek rotation leta hai. To jawab 1 1 hai.

## Samasya samjho

- `p[i]` wo clerk hai jo abhi counter `i` par hai.
- Rotation koi bhi teen counters le sakta hai, sirf padosi nahi.
- Ek swap kam hona hamesha rotations se bada hai.

> **Note:** Counter se clerk se counter follow karne par sab cycles me bat jaata hai. Ghar par hone ka matlab length 1 ke n cycles.

## Hal tak pahuncho

### Example 1: chaar ka cycle aur do ka cycle

2 3 4 1 6 5 lo. Cycles ki length 4 aur 2 hai, koi cycle odd nahi. 6 - 2 = 4 even hai, to swap nahi chahiye. Rotations (6 - 0) / 2 = 3.

**Kyun ye example?** Do even cycles ko swap nahi chahiye, jabki akele har ek ko chahiye hota.

### Brute force

Saare arrangements khojo, pehle swaps gin kar. 10 clerks me hi lakhon arrangements hain.

### Optimal

Ek rotation do swaps ke barabar hai, to arrangement ki parity wahi rehti hai. n minus cycles odd ho to ek swap zaroori hai aur ek kaafi hai. Ant me n odd cycles hote hain. Rotation odd cycles zyada se zyada 2 badhata hai, to baaki ke aadhe rotations kam se kam lagenge. Ye ban bhi jaata hai: lambe odd cycle se do jagah alag karo, ya do even cycles jodo. Swap ek even cycle ko do odd me kaate, jisse 2 judte hain. To rotations (n - odd - 2 * swaps) / 2.

## Code likho

Input padho, `restoreCounters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clerks-return-to-own-counters-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: saare cycles ginna, ya har even cycle par ek swap kharch karna.

**Pehle dhoondho move kya nahi badal sakta, phir gino baaki ko wo kitni tez badal sakta hai.**
