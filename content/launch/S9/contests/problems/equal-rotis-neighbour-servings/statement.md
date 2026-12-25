After practice, `n` pahalwans sit in one straight row. Pahalwan `i` already has `rotis[i]` rotis in his thali.

The cook serves in only one way: he picks **two pahalwans who sit next to each other** and gives **one roti to each** of the two. That is one serving. He cannot take rotis back, and he cannot serve just one person.

**Find the fewest servings after which every thali has the same number of rotis.** The final number is not fixed; it can be any number you can reach. If equal thalis can never be reached, the answer is `-1`.

Write the function `fewestServings(n, rotis)` (in Python and C: `fewest_servings`) that returns the answer.
