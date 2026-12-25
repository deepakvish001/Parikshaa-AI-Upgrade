## Problem

**List every student's name and section.**

In the first sample there are three students, so there are three rows, such as `Meena` with `A`.

## Understand The Problem

The table has four columns, but the list needs only two. `name` comes first and `section` second. Every student stays in the list. Nothing is filtered, merged or sorted.

> **Note:** Two rows that look the same can still be two different students. Do not remove them unless the task asks.

## Coming Up With The Solution

Picture the table as a register. Cover the columns `admission_no` and `village` with your hand. What you still see is the answer. `SELECT` does exactly this: you name the columns, and it reads them from every row.

**Why this example?** Take two students called `Asha`, one in section `A` and one in `B`. They must give two rows. It shows that we copy rows and do not collect names.

## Writing The Solution

Start with `SELECT`. Write `name, section` in that order, then `FROM students`. A short table name such as `s` also works, as the second tab shows. Avoid `SELECT *`: it returns all four columns in the table's own order, so the office would get numbers and villages it never asked for.

[[code-tabs]]

## Testing / Reflection

Check a school with one student: one row. Check an empty table: no rows. Check namesakes in the same section: both appear, because we never used `DISTINCT`.

**Time complexity:** one full scan of `students`, so `O(n)` for `n` students. No sorting and no index is needed.

**Remember:** the order after `SELECT` is the order of the columns.
