For Diwali, a box holds `n` diyas. Each diya has a number painted on it, and all numbers are different. You build a **ladder**: pick some diyas and place them from the bottom upwards.

Between two neighbours of the ladder, the upper number must be the lower number times **one prime number**. But one diya broke on the way, so **at most once** in the whole ladder, the upper number may be the lower number times **two primes** (the two primes may be equal, like `2 · 2`).

**Find the largest number of diyas a ladder can have.** A single diya is a ladder.

Write the function `longestLadder(n, a)` (in Python and C: `longest_ladder`) that returns this number.
