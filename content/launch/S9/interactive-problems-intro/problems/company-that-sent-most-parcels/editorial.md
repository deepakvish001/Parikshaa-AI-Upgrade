## Problem

**Decide with same-or-not questions whether one sender has more than half the parcels.**

```text
Input           Output
7               1 4
3 5 3 3 8 3 5
```

Parcels 1, 3, 4 and 6 share a sender. Four of seven is a majority, and 1 is the smallest of them.

## Understand The Problem

- You learn only whether two parcels match, never who sent them.
- "More than half" means `2 * count > n`.
- The limit allows about two questions per parcel.

> **Note:** At most one sender can have more than half.

## Coming Up With The Solution

### Example 1: a candidate that is cancelled

Senders, as we would see them, are `A B A A C`. Parcel 1 is the candidate, balance 1. Parcel 2 differs, balance 0. Parcel 3 becomes the candidate for free, balance 1. Parcel 4 matches, balance 2. Parcel 5 differs, balance 1. Now verify parcel 3 against the others.

**Why this example?** It shows a free step: at balance 0 no question is needed.

### Brute force

Keep one parcel of every group and compare each new parcel with all of them. With many senders that is about `n^2 / 2` questions.

### Optimal

Removing two parcels of different senders keeps a majority a majority, because at most one of the two belonged to it. So hold a candidate and a balance. A match raises the balance, a mismatch cancels one pair, and at balance 0 the next parcel takes over. Only a real majority is certain to survive, but a survivor need not be a majority. So spend up to `n - 1` more questions comparing the candidate with everyone, counting the matches and taking the smallest number.

## Writing The Solution

Read the input, call `bigSender`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:company-that-sent-most-parcels-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: returning the survivor without checking it.

**Cancel different pairs to find the only possible majority, then verify it.**
