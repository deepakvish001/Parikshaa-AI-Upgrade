`n` athletes wait on the ground. Athlete `i` scored `x[i]` points in the sprint and `y[i]` points in the long jump.

The selector repeats this while somebody is on the ground: he picks one of the athletes still there, each with the same chance, and calls him for a trial. Then **the called athlete goes home, and so does every athlete whose sprint points are not more than his and whose jump points are not more than his.**

**Find the expected number of athletes who are called for a trial.** The answer is a fraction `P/Q`. Print `P · Q^(-1)` modulo `998244353`.

Write the function `expectedCalls(n, x, y)` (in Python and C: `expected_calls`).
