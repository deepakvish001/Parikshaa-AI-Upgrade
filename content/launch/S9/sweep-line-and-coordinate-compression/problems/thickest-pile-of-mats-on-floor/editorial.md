## Problem

**Find the largest number of mats over one spot and the total area with that number.**

```text
Input     Output
3         3 1
0 0 4 4
2 2 6 6
3 1 5 3
```

The first two mats share the square from 2 to 4. The third mat crosses it only from x = 3 to 4 and y = 2 to 3. So the thickness 3 covers an area of 1.

## Understand The Problem

- A mat is given by two opposite corners.
- The area is measured in square units and can be as large as 10^18.
- Only regions with area count, so touching edges add nothing.

> **Note:** The edges cut the floor into at most 999 × 999 cells, however large the coordinates are.

## Coming Up With The Solution

### Example 1: two separate crossings

Take mats (0, 0, 2, 2), (1, 0, 3, 2), (10, 0, 12, 2) and (11, 0, 13, 2). The x edges are 0, 1, 2, 3, 10, 11, 12, 13. The cells from 1 to 2 and from 11 to 12 have thickness 2, each of area 2. The answer is 2 and 4.

**Why this example?** The best thickness appears twice, so both pieces have to be added.

### Brute force

Cut at all edges and check all mats for each cell. With 500 mats that is about 500 million checks.

### Optimal

Inside a cell between neighbouring edges, the thickness is the same everywhere. So replace each coordinate by its rank. For every mat, add 1 at its lower left corner of the difference grid, -1 at the two other corners on the far sides, and 1 at the far corner. Prefix sums along rows and then columns give each cell its thickness. Multiply by the real width and height, and keep the sum for the largest value.

## Writing The Solution

Read the input, call `thickest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:thickest-pile-of-mats-on-floor-run]]

The time complexity is O(n²) and the extra space is O(n²).

Common mistake: using the compressed width, which is always 1, or an int for the area.

**Compress the coordinates to count, but measure with the real ones.**
