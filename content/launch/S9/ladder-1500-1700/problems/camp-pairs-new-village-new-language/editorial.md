## Problem

**Count the pairs of volunteers who differ both in village and in language.**

```text
Input       Output
5           4
1 1 2 2 3
5 6 5 6 5
```

Five volunteers make 10 pairs. 2 pairs share a village and 4 pairs share a language, and no pair shares both. So 10 - 2 - 4 leaves 4.

## Understand The Problem

- `village[i]` and `lang[i]` describe the same volunteer.
- A pair is bad when at least one of the two things is equal.
- Order inside a pair does not matter.

> **Note:** Village number 3 and language number 3 have nothing to do with each other.

## Coming Up With The Solution

### Example 1: two twins and one outsider

Take villages 1, 1, 2 and languages 7, 7, 8. There are 3 pairs. One pair shares a village, one shares a language, and it is the same pair. 3 - 1 - 1 + 1 = 2.

**Why this example?** The twins are removed twice by the two subtractions. The example shows why one of them must come back.

### Brute force

Check all pairs. With 100000 volunteers that is about 5 billion checks, too slow.

### Optimal

Counting what is bad is easy, because bad means inside one group. Bad pairs are those in one village, plus those in one language, minus those in both, which were counted twice. Walk through the volunteers. For volunteer number `i` there are `i` earlier ones. Subtract the earlier ones of the same village and of the same language, add back the ones with both, and then record this volunteer in the three maps.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camp-pairs-new-village-new-lan-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting to add back the pairs that are equal in both, or storing the total in 32 bits.

**When "different in everything" is hard to count, count "equal in something" and subtract.**
