**Write the function `joinPieces(total, pieces)`, which puts a recipe back together from numbered pieces, or says which pieces are missing.** The pieces can arrive in any order, some more than once, some never.

`total` is how many pieces the recipe was cut into. `pieces` is an array of `[number, text]` in the order of arrival; `number` is a number and `text` is a string. Numbers are `1`, `2`, `3` and so on.

- If every piece from `1` to `total` came at least once, return the whole recipe: the texts in the order of their numbers, each piece **once**, with nothing added between them.
- If not, return the word `missing`, then the numbers of **all** pieces that never came, smallest first, with one space before each number.

When a piece comes again, it has the same text as before. A `-` in a text stands for a space, so that a piece never has a real space in it; keep it as it is.

The program around your function reads the input and prints what you return.
