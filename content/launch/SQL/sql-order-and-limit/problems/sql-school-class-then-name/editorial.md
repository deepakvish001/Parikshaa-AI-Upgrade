## Problem

**List every student's class and name, class by class, with names from A to Z inside a class.**

## Understand The Problem

The table is not stored in any promised order. If we want an order, we must ask for it.

> **Note:** Without `ORDER BY`, a database may return rows in any order, even if today's result looks sorted.

We show two columns, `class_no` and `name`, and we show every row. Nothing is removed or merged, so two students with the same name both stay.

## Coming Up With The Solution

Think of how you arrange answer sheets by hand. First you make one pile for each class. Then you sort each pile by name.

Take Kabir and Ravi of class 7, and Dev of class 6. **Why this example?** It needs both rules: Dev goes first because of the class, and Kabir goes before Ravi because of the name.

SQL does the same with two columns in `ORDER BY`. The first column is the main rule. The second column is used only when the first is equal. So the order of the columns matters: `name, class_no` would sort the whole school by name.

## Writing The Solution

Pick the two columns, then sort by `class_no` and after it by `name`. Both go from small to large, which is the default, so we need no extra word.

[[code-tabs]]

## Testing / Reflection

On the sample, class 6 gives Asha and Dev, then class 7 gives Kabir and Ravi.

**Time complexity:** reading all rows takes `O(n)` and sorting them takes `O(n log n)`, so the total is `O(n log n)`. An index on (`class_no`, `name`) could skip the sort.

**Common mistakes:** writing the name first, sorting only by class, or trusting the admission number to follow the names.
