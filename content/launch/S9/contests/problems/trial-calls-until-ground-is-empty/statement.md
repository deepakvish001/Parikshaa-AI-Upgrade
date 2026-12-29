`n` athletes wait on a ground. Athlete `i` has `x[i]` sprint points and `y[i]` long jump points.

While somebody is on the ground, pick one of those still there, each with the same chance. Then **the picked athlete goes home, and so does every athlete whose sprint points are not more than his and whose jump points are not more than his.**

**Find the expected number of athletes who are picked.** The answer is a fraction `P/Q`. Print `P · Q^(-1)` modulo `998244353`.

Write the function `expectedCalls(n, x, y)` (in Python and C: `expected_calls`).
