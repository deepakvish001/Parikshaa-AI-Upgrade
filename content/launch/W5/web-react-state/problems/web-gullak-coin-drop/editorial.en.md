## The idea

Each time a component runs, it gets its own `rupees`, and that number never changes inside this run. A coin that was dropped at ₹0 still sees ₹0 when it falls in later. So do not tell React the new total. Tell it **how to get the next value from the one before**.

## Step by step

**1. See where a coin gets lost.** The starter says:

```jsx
fall(() => setRupees(rupees + value));
```

Drop one of each and shake: the three coins work out `0 + 1`, `0 + 2` and `0 + 5`. The last one wins: `₹5` and not `₹8`.

**2. Give the setter a function.**

```jsx
setRupees((rupees) => rupees + value);
```

React calls it with the newest value. The three coins now work out `0 + 1`, `1 + 2` and `3 + 5`. Coins from three separate clicks are safe in the same way.

**3. Count the coins too.** The number of coins does not follow from the rupees, as ₹5 can be one coin or five. So it is a state of its own, and it changes in the same place:

```jsx
setCoins((coins) => coins + 1);
```

**4. The handful stays simple.** It calls `drop` three times. There is no special sum, because each coin takes care of itself.

## Common mistakes

- **Only the handful is repaired.** Adding ₹8 in one go gives the right answer for that button, but two stuck coins from two clicks still lose one.
- **One setter is left as it was.** The rupees are right, but `coins + 1` still counts from an old number.
- **Clicks are refused while a coin is stuck.** Nothing goes wrong in the sum, but the second coin never gets in.
- **Starting at 0.** Dadi's gullak already holds ₹120. Use the props as first values.

## The whole solution

[[code-tabs]]
