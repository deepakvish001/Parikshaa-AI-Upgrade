The school office pins short notices on a board, one notice a line. The peon wants to know how many notices talk about one word, such as `test`.

**Write the function `count_notices`.** Its first argument `$1` is the word, and the notices come on standard input. Print the number of **lines** that contain the word as a **whole word**.

A whole word means the characters just before and just after it are not letters, digits or `_` (or there is no character there). So `test` is found in `test.` and `re-test`, but not in `tests`, `contest` or `test2`. Capital and small letters are different: `Test` is not `test`. A line with the word twice still counts as one.
