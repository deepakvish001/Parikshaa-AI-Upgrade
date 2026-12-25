## Problem

List every (tour, guide) pair where the guide is good enough in **all** the languages of the tour. This "for all" question is called **relational division**.

## Understand The Problem

A pair fails as soon as one need is unmet. A need is met if **at least one** skill row of that guide has the same language and `level >= min_level`. A NULL level never passes that test.

A tour that needs nothing has no need that can fail, so every guide qualifies.

## Coming Up With The Solution

SQL has no "for all". We say it with two negations: **keep the pair if there is no need that has no matching skill.**

- The outer query makes all candidate pairs with `CROSS JOIN`.
- The middle `NOT EXISTS` looks for a bad need of this tour.
- The inner `NOT EXISTS` defines bad: no skill row satisfies it.

**Why this example?** In the first sample Bilal knows only Russian. The French need of tour 1 has no matching row, so the pair is dropped. For tour 2 nothing is missing, so it stays.

> **Note:** Counting matches and comparing with the number of needs looks simpler, but it loses tours with 0 needs and breaks on re-test rows.

## Writing The Solution

[[code-tabs]]

## Testing / Reflection

Check a tour with no needs, a guide with no skills, an awaited result and a language listed twice.

**Time complexity:** with T tours and G guides we test T·G pairs. An index on `guide_skills(guide_id, language)` and on `tour_needs(tour_id)` makes each test a few lookups. Without them every test scans the tables. Sorting the answer costs O(P log P) for P pairs.

**For all means: there is no counterexample.**
