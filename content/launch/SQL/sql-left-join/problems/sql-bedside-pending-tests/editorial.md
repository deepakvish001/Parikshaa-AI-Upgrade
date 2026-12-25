## Problem

**List the patients now in the ICU with their pending lab tests, and write `none` for a patient who has nothing pending.**

## Understand The Problem

Two tables, two different jobs. `inpatients` chooses the people. `lab_tests` only adds details to them.

> **Note:** In a `LEFT JOIN`, a condition in `ON` never removes a left row. A condition in `WHERE` can.

## Coming Up With The Solution

1. A patient with no tests. **Why this example?** The join finds nothing and must still keep the patient.
2. A patient whose results are all in. **Why this example?** Rows exist, but none is pending. This separates `ON` from `WHERE`.
3. A discharged ICU patient. **Why this example?** That patient must go, so this condition must be able to remove left rows.

So "pending" belongs in `ON`, and "in the ICU now" belongs in `WHERE`. An unmatched patient has NULL in `test_name`, which `COALESCE` turns into `none`.

## Writing The Solution

The first query does it in one join. The second filters each table in a CTE first, which makes the same mistake hard to write.

[[code-tabs]]

## Testing / Reflection

In the sample, Sana matches no test and gets one `none` row. Ravi's Sugar row fails the `ON` condition, and his other two rows stay. Uma fails `WHERE`.

The time complexity is a scan of the patients, an index lookup of each patient's tests and a sort of the output, about `O((P + T) log(P + T))`.

**Common mistakes:** putting `result_on IS NULL` in `WHERE`; putting `discharged_on IS NULL` in `ON`; sorting by `test_id` as if ids showed the order of the tests.
