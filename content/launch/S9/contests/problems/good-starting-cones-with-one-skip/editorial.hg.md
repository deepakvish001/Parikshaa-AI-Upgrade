## Samasya

**Un starting cones ko gino jahan se zyada se zyada ek jump ke saath round poora ho sakta hai.**

```text
Input         Output
5             4
3 -5 4 -1 1
```

`3 -5 4 -1 1` me `-5` chhodne se starts 1, 2, 3 aur 5 bach jaate hain. Cone 4 se stamina turant girti hai, aur wo cone chhodne ke baad bhi `-5` bahut zyada hai.

## Samasya samjho

- Runner cone `i` se guzarta hai to `a[i]` stamina me judta hai.
- Jump zaroori nahi, aur chhoda hua cone kuch nahi jodta.
- Stamina theek 0 ho sakti hai, sirf 0 se neeche jaane par round khatam hota hai.

> **Note:** Totals 10^11 tak pahunch sakte hain, to 64 bits lo.

## Hal tak pahuncho

### Example 1: girne se pehle do hurdles

`5 -4 -2 4 -3` ko cone 1 se lo. Totals 5, 1, -1 hain, to girna cone 3 par hota hai. Cone 3 chhodne se 5, 1, phir 5, 2 milta hai: poora. Par sirf wahi cone chhodna jahan gire hamesha kaafi nahi, kyunki pehle wala `-4` chhodne se zyada stamina bach sakti hai.

**Kyun ye example?** Isse dikhta hai ki chhodne ke liye best cone girne tak ka sabse chhota hai, yahan `-4`: 5, 3, 7, 4.

### Brute force

Har start ko har jump ke saath try karo aur round chalo. Ye lagbhag `n^3` steps hain, sabse bade ghere ke liye 10^15.

### Optimal

`P` lap ke running totals aur `f` wo pehli jagah maano jahan `P` 0 se neeche hai. `f` ke baad wala chhoda cone madad nahi kar sakta, to wo `f` par ya usse pehle hai. Cone `j` chhodne se baad ke saare totals `-a[j]` se badalte hain: `f` se pehle wo negative nahi the, to sirf `f` se aage wale totals matter karte hain, aur unhe `P ≥ a[j]` chahiye. Sabse aasaan `f` tak ka sabse chhota `a[j]` hai. To start theek tab achha hai jab lap ka minimum kam se kam us value jitna ho. Doubled array ke prefix sums par next-smaller stack `f` deta hai aur sabse chhota cone bhi saath rakhta hai, aur sliding window lap ka minimum deta hai.

## Code likho

Input padho, `goodStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:good-starting-cones-with-one-s-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: girne wala cone chhodna, ya poore ghere ka sabse chhota cone chhodna.

**Ek skip ho to sirf pehli failure tak dekho: skip wahin hona chahiye.**
