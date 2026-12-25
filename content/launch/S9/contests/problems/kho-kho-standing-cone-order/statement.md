A very long kho-kho practice lane has a cone on every square `1, 2, 3, ...`. At the start all cones lie **flat**. Then `n` players run one after another. Player `i` flips every cone on the squares from `l` to `r`: a flat cone is stood up, and a standing cone is laid flat.

After all the runs, the coach asks `q` questions. Each question is a number `k`: **on which square is the `k`-th standing cone**, counting from square `1`?

Write the function `standingCones(flips, asks)` (in Python and C: `standing_cones`) that returns one square for each question, or `-1` if fewer than `k` cones are standing.
