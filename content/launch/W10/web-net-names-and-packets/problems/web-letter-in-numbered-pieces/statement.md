Nani sends a recipe from her village over a weak network. The network never carries a long text in one go: the text is cut into small **pieces**, and each piece travels on its own with a number on it, `1`, `2`, `3` and so on. The pieces can arrive in any order. Some arrive more than once, and some never arrive.

**Write the function `joinPieces(total, pieces)`.** `total` is how many pieces the recipe was cut into. `pieces` is an array of `[number, text]` in the order of arrival; `number` is a number and `text` is a string.

- If every piece from `1` to `total` came at least once, return the whole recipe: the texts in the order of their numbers, each piece **once**, with nothing added between them.
- If not, return the word `missing`, then the numbers of **all** pieces that never came, smallest first, with one space before each number.

When a piece comes again, it has the same text as before. A `-` in a text stands for a space, so that a piece never has a real space in it; keep it as it is.

The program around your function reads the input and prints what you return.
