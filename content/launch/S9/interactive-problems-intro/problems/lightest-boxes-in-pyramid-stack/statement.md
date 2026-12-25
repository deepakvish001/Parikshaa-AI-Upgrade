A godown keeps `n` boxes in a pyramid. Box `1` is on top. Draw them as a tree: boxes `2i` and `2i + 1` (when those numbers are at most `n`) stand **under** box `i`. For safety, **each of them is heavier than box i**. All weights are different. There is no other rule: a box deep down on one side may be lighter than a box high up on the other side.

`ask(i)` returns the weight of box `i`. **Find the weights of the `k` lightest boxes, in increasing order.** You may call `ask` at most `2k - 1` times; a further call prints `Too many questions` and stops the program.

Write the function `lightestBoxes(n, k)` (in Python and C: `lightest_boxes`).
