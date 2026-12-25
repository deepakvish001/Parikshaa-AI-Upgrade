## Samasya

**c jagah wali siding se wagons ko sabse chhote possible order me nikaalo.**

```text
Input       Output
5 2         3 1 4 2 5
3 5 1 4 2
```

c = 2 par pehle wagon 1 pahunch se bahar hai, to 3 nikalta hai. Phir 5 park hota hai aur 1 nikalta hai.

## Samasya samjho

- Siding ek stack hai jiska size zyada se zyada `c` hai.
- Wagon seedha nikal sakta hai, par use pal bhar ke liye khaali jagah chahiye.
- Order wagons ka ek permutation hai.

> **Note:** Bada c kabhi jawab kharab nahi karta.

## Hal tak pahuncho

### Example 1: bhari siding

c = 2, line 2 3 1. Wagon 2 aur 3 tak pahunch hai, to 2 nikalta hai. Ab 3 aur 1 tak pahunch hai, to 3 park karo, 1 bhejo, phir 3. Order 2 1 3.

**Kyun ye example?** Wagon 2 ke jaane se jagah khaali hui aur window 1 tak pahunch gayi.

### Brute force

Push aur pull ko har tarah mila kar try karo. Aise tareeke 4^n ki tarah badhte hain.

### Optimal

Order greedy banao, sabse chhota pehle. Andar s wagons hon to agla nikalne wala siding ka top hai ya line ke agle c - s wagons me se ek. Sabse chhota lo. Wo line me ho to uske pehle wale push karo aur use bhej do. Is window ka left end sirf aage jaata hai aur right end bhi kabhi peeche nahi. To deque minimum rakhta hai, aur har wagon usme ek baar aata aur ek baar jaata hai.

## Code likho

Input padho, `leavingOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:small-siding-smallest-leaving-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: kuch jagah bhari hone par bhi c wagons ki window dekhna.

**Poocho agla kya aa sakta hai, sabse chhota lo, aur us set ko sahi structure me rakho.**
