## Problem

**Build one tower with the largest cheer, where only the bottom boy has no limit.**

```text
Input    Output
4        15
2 3 5
3 6 6
4 1 4
10 0 1
```

Boys 1 and 2 satisfy their limits, and boy 3 takes the brace.

## Understand The Problem

- The load is the weight of everybody above, not only the next boy.
- At most one boy gets no limit, and he is at the bottom.
- A tower of one boy is always safe.

> **Note:** A limited boy never has more than `s` above him, so the total weight of the limited boys is at most the largest `s + w`.

## Coming Up With The Solution

### Example 1: who should be higher

Take A with w 4, s 2 and B with w 1, s 6. A above B loads B with 4, which is fine. B above A loads A with 1, also fine. With a third boy of weight 1 on top, A above B puts 5 on B, but B above A puts 2 on A, also fine. The smaller w + s, which is 6 for A, can stay higher.

**Why this example?** It shows that the sum, not s alone, decides.

### Brute force

Try every tower from the top. It is factorial.

### Optimal

Take two neighbours, X above Y. If `w_X + s_X > w_Y + s_Y` and the pair is safe, then swapping them is safe too. So some best tower has w + s increasing downwards, apart from the braced boy. Go through the boys in this order and build downwards. The only thing that matters is the weight so far. Keep the best cheer for each weight, in one table without the brace used and one with it used. A boy may be skipped, stacked if the weight fits his `s`, or take the brace, which adds cheer and no weight that anyone must carry.

## Writing The Solution

Read the input, call `bestCheer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dahi-handi-tower-with-steel-br-run]]

The time complexity is O(n · W), W is about 10^4 and the extra space is O(W).

Common mistake: building the tower first and giving the brace to a leftover boy.

**The exchange argument gives the order, a knapsack chooses the boys.**
