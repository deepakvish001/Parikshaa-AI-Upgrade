A halwai numbers his recipes `1, 2, 3, ...`. Recipe `1` is plain sugar syrup. Every recipe `x > 1` was made from one older recipe: recipe `x / p`, where `p` is the **smallest prime number that divides `x`**. So the recipes form a family tree with recipe `1` at the root.

For example, recipe `12` comes from `6`, `6` comes from `3`, and `3` comes from `1`.

A **step** goes from a recipe to the recipe it was made from, or back the other way. **For each of `q` pairs `(a, b)`, find the smallest number of steps from recipe `a` to recipe `b`.**

Write the function `treeDistance(q, a, b)` (in Python and C: `tree_distance`) that returns the `q` answers in order.
