## Problem

**Find the fewest raids, counted for both teams, after which the score can be x to y.**

```text
Input     Output
3         6
6 9 3     6
12 12 4   5
9 3 3
```

With k = 3, the score 6 needs 2 raids and 9 needs 3. Yamuna's third raid is raid 6. The other matches work the same way.

## Understand The Problem

- The order of raids never changes: Ganga takes the odd turns and Yamuna the even turns.
- A raid may give 0 points, so a team can waste turns while the other one still needs them.
- A score of 0 to 0 needs no raid at all.

> **Note:** The answer counts the raids of both teams, also the empty ones.

## Coming Up With The Solution

### Example 1: the team that raids first needs more

Take x = 11, y = 4 and k = 5. Ganga needs 3 raids and Yamuna 1. Ganga's third raid is turn 5, Yamuna's first is turn 2. So the answer is 5.

**Why this example?** Twice the larger count would give 6, but Ganga's last raid is an odd turn.

### Brute force

Try 0, 1, 2, ... raids until both teams have had enough. With k = 1 and large scores this takes billions of steps.

### Optimal

Ganga needs a = ceil(x/k) raids and Yamuna b = ceil(y/k). After r raids Ganga has raided (r+1)/2 times and Yamuna r/2 times, rounded down. The smallest r that covers both is the larger of 2a - 1 and 2b, and never below 0.

## Writing The Solution

Read the input, call `minRaids`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-raids-for-a-scoreline-run]]

The time complexity is O(t) and the extra space is O(1).

Common mistake: taking 2 · max(a, b), which forgets that the first team finishes on an odd turn.

**When turns alternate, write down the turn number of each player's last move.**
