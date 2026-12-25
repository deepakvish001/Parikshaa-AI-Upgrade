## Problem

**Find the area of the hall that has at least k coats, when every band crosses the whole hall.**

```text
Input      Output
10 6 2 3   30
1 2 7
1 5 10
2 3 6
```

Along x, the counts 0, 1, 2 take widths 2, 6 and 2. Along y, the counts 0 and 1 take lengths 3 and 3. Width with 2 coats times 6, plus width with 1 coat times 3, gives 12 + 18 = 30.

## Understand The Problem

- A type 1 band depends only on x, a type 2 band only on y.
- Unpainted margins matter too: the other direction may give them coats.
- The area can reach 10^18.

> **Note:** Do not build a grid. With 30000 bands it would have hundreds of millions of cells.

## Coming Up With The Solution

### Example 1: a cross with one doubled band

Take a 6 by 4 hall, k = 2, two type 1 bands both from 0 to 2 and one type 2 band from 1 to 3. Along x: width 4 has count 0 and width 2 has count 2. Along y: length 2 has count 0 and length 2 has count 1. Count 2 along x takes the full length 4, area 8. Count 0 needs 2 from y, which never happens. The answer is 8.

**Why this example?** One direction alone reaches k, and the other direction can never do it.

### Brute force

Cut the hall into cells at every band end and count the bands over every cell. The number of cells grows with n squared, far too many.

### Optimal

The coats at a spot are A(x) + B(y). So sweep the x ends to get, for each i, the total width where A is i, including the part with no band. Do the same for y. Make suffix sums of the y lengths. For each i, add width of i times the y length where B is at least k - i, or all of H if i is already k or more.

## Writing The Solution

Read the input, call `coatArea`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coats-of-bands-on-hall-floor-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: dropping the part between the last band and the far wall.

**If a value is a sum of an x part and a y part, solve the two lines apart and combine the counts.**
