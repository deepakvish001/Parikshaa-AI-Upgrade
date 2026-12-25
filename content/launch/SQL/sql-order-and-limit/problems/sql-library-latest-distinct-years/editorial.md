## Problem

**List the 3 newest publication years, each only once.**

In the sample the answer is 2024, 2023, 2022. The older year 2019 appears on two books and does not make the list.

## Understand The Problem

Three steps: keep each year once, sort newest first, cut after 3 rows.

> **Note:** `DISTINCT` works before `LIMIT`. So the limit counts different years, not books.

## Coming Up With The Solution

Take books from 2025, 2025, 2021 and 2018.

**Why this example?** Without `DISTINCT`, 2025 fills two of the three places. It also has gaps: asking for years at most 2 below the newest would return only 2025, although 2021 and 2018 are the next years on the shelf.

The order of `book_id` is no help either: an old book can be added to the library today.

## Writing The Solution

Select the distinct year, order it downwards and limit to 3. The second tab gets one row per year with `GROUP BY`, a tool you meet later.

[[code-tabs]]

## Testing / Reflection

With only one year in the table the answer is one row, and with no books it is empty.

**Time complexity:** one scan of `n` books, then removing repeats and sorting, `O(n log n)`. An index on `published_year` would let the database stop early.

**Common mistakes:** forgetting `DISTINCT`, treating the latest years as the last three calendar years, and sorting by the id.
