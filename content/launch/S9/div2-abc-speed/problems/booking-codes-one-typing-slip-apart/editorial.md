## Problem

**Count the pairs of codes that one changed character or one swap of neighbours can turn into each other.**

```text
Input   Output
3 3     2
AB1
AB7
BA1
```

AB1 and AB7 differ only at the end. AB1 and BA1 swap the first two characters. The third pair needs more than one slip, so the count is 2.

## Understand The Problem

- A change keeps all other characters.
- A swap changes two neighbouring positions at once, and they must be different.
- A change alters one position, so no pair is counted by both kinds.

> **Note:** Pairs are counted by places in the list, so repeats matter.

## Coming Up With The Solution

### Example 1: repeated codes

Take AA, AB, AA. When AB arrives, hiding position 1 gives A*, seen once, so one pair. When the second AA arrives, A* was seen twice, but one of those is the equal code AA, so only one more pair. The total is 2.

**Why this example?** Equal codes look alike in every hidden form and must be taken away.

### Brute force

Compare all pairs character by character. With 90000 codes that is about 4 billion pairs.

### Optimal

Walk the list once. Keep how many times each full code was seen, and each code with one position hidden. For a new code and every position, add the count of its hidden form minus the count of equal codes. Then, for every two different neighbours, build the swapped code and add how often it was seen. The answer needs 64 bits.

## Writing The Solution

Read the input, call `slipPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:booking-codes-one-typing-slip-run]]

The time complexity is O(n · k^2) and the extra space is O(n · k).

Common mistake: forgetting to subtract equal codes, once for every position.

**Hide the part that may differ, count the rest, and remove exact copies.**
