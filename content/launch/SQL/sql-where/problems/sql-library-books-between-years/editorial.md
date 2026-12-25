## Problem

**Show the title and year of every copy published from 2005 to 2015.**

In the sample, *Kite Season* (2008) and *Clay Lamps* (2013) are chosen. The 1999 book is too old and the 2021 book is too new.

## Understand The Problem

There are two limits, a lowest year and a highest year. A row stays only when it is inside both. The words "both years included" matter: a book from 2005 or 2015 belongs on the shelf.

> **Note:** `BETWEEN a AND b` includes `a` and `b`. Write the smaller value first: `BETWEEN 2015 AND 2005` matches nothing.

## Coming Up With The Solution

Try the years 2004, 2005, 2015 and 2016.

**Why this example?** These are the two ends and their outside neighbours. The sample years 2008 and 2013 look right even with a wrong sign, but these four do not.

## Writing The Solution

Use `WHERE` with `BETWEEN`. The second tab writes the same range with two comparisons joined by `AND`, using `>=` and `<=`, not `>` and `<`.

[[code-tabs]]

## Testing / Reflection

For 2005, the check 2005 to 2015 is true. For 2016 it is false.

When no book is in the range, the result is empty. Each row is one copy, so two copies of a book must appear twice. `DISTINCT` would merge them.

**Time complexity:** every row is checked once, `O(n)`.

**Common mistakes:** leaving out an end year by using `<` or `>`, putting the larger year first, and removing repeated copies. Before you run a range query, say the two ends aloud and ask if each one belongs.
