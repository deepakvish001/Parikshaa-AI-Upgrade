## The idea

There are two kinds of `Record`. `Record<Sweet, number>` has a fixed list of keys, so the compiler counts them for you. `Record<string, number>` takes any key, so it cannot know which ones are really there. That second part is your job.

## Step by step

**1. The missing sweet.** `Property 'halwa' is missing in type '{ kheer: number; jalebi: number; }'` names the word that was forgotten. Add `halwa: 16`. If the mess makes a fourth sweet one day, this list turns red again.

**2. Any dish may be a key.** `Counts` had room for `chole` and `rajma` alone. Nobody knows today what the slips will say:

```ts
type Counts = Record<string, number>;
```

`{ [dish: string]: number }` means the same, with a name for the key.

**3. The first vote.** The red lines are gone, and the page still says `NaN`. The type says `number`, but for a new dish the object holds nothing, and `undefined + 1` is `NaN`. Start from 0:

```ts
counts[dish] = (counts[dish] ?? 0) + 1;
```

**4. One key for each dish.** `trim()` and `toLowerCase()` turn ` Rajma` and `RAJMA` into one key. A slip that is empty after that is left out.

**5. The winner.** Keep the best dish so far, and change it only when another has more votes. An object gives its dishes in the order in which they came in, so with `>` the first one keeps a tie.

## Common mistakes

- **`>=` in place of `>`.** In the second week `kadhi` and `chole` have 2 votes each, and the later one would win.
- **`counts` outside the function.** The second count then starts with the old votes.
- **`as Record<Sweet, number>`.** You promise a price that is not there, and the page prints `₹undefined`.

## The whole solution

[[code-tabs]]
