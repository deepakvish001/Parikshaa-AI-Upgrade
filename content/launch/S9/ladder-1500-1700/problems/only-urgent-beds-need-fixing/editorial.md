## Problem

**Put every urgent patient in their own bed with as few swaps as possible.**

```text
Input       Output
5 3         2
2 3 1 5 4
1 4 5
```

The first loop of three beds has one urgent patient and costs 1. The loop of two beds has two urgent patients and also costs 1. The total is 2.

## Understand The Problem

- `to[i]` is the home of the patient who now lies in bed `i`.
- The urgent list names beds as they are now, not homes.
- Patients who are not urgent may stay in wrong beds.

> **Note:** A patient who is already home is a loop of length 1 and costs nothing.

## Coming Up With The Solution

### Example 1: a ring of four beds

Take `to` = 2, 3, 4, 1 with urgent beds 1 and 3. There is one loop of length 4 with 2 urgent patients, so 2 swaps: send each urgent patient home by itself.

**Why this example?** The other two patients end up exchanged or misplaced, which is allowed. Fixing the whole ring would cost 3.

### Brute force

Try all swaps level by level until the condition holds. The number of arrangements grows like n!, so it works only for tiny wards.

### Optimal

Follow homes from a bed until you come back. This is a cycle, and a swap inside it sends one patient home and leaves a shorter cycle. With c urgent patients in a cycle of length L, c swaps are enough. No swap sends two home, except the last swap of a cycle, which sends both. That saves one only when everyone in the cycle is urgent, giving L - 1. So each cycle costs min(c, L - 1).

## Writing The Solution

Read the input, call `minSwaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:only-urgent-beds-need-fixing-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: charging one swap per urgent patient, which is one too many for a cycle that is fully urgent.

**In a permutation, think cycle by cycle, and check what the last swap of a cycle does.**
