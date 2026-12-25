A long godown has shelves `1` to `n` in a row. Their loads **strictly increase up to one shelf and strictly decrease after it**. The heaviest shelf may be the first or the last one. Two shelves on different sides of it may carry the same load.

`ask(i)` returns the load of shelf `i`. **Find the heaviest shelf and its load.** You may call `ask` at most `29` times, however large `n` is; a thirtieth call prints `Too many questions` and stops the program.

Write the function `heaviestShelf(n)` (in Python and C: `heaviest_shelf`) that returns the shelf and its load.
