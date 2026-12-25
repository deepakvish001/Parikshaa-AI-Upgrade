## Problem

**Find the discharged patients who had no attended follow-up in the 14 days after leaving.**

## Understand The Problem

We look for something that is missing. That is an anti join: keep the left rows that found no partner.

> **Note:** In an anti join, everything that defines "a partner" goes in `ON`. The only test in `WHERE` is that the partner's key is NULL.

## Coming Up With The Solution

1. A discharge with no visit. **Why this example?** The simplest missing case.
2. A visit on day 25, or one not attended. **Why this example?** A row exists, but it must not count.
3. One visit on day 7 and another on day 24. **Why this example?** The discharge is done, although one of its rows is bad.

Example 3 rules out joining all visits and then filtering the bad rows: the bad row would list a patient who did come. So only good visits may join. A good visit is attended, later than the discharge day and no later than `date(discharged_on, '+14 days')`.

## Writing The Solution

The second query says the same with `NOT EXISTS`, using `julianday` to count the days.

[[code-tabs]]

## Testing / Reflection

In the sample, Gopal's visit passes all the tests, so his row has a visit id and `WHERE` removes it. Imran's visit is too late and Juhi's was missed, so both get a NULL row and stay. Hina never had a row.

The time complexity is one index lookup of visits per discharge plus the sort, about `O((D + F) log(D + F))`.

**Common mistakes:** ignoring `attended`; filtering bad visits after the join; letting a same-day visit count.
