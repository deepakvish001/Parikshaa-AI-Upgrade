**Write the function `print_tape`** that prints telegrams on a tape `w` characters wide, **newest first**.

`print_tape w` reads the telegrams from standard input, oldest first. A telegram longer than `w` is cut after every `w` characters and goes on in the next line. Its pieces stay in their own order.

Every printed line gets a number, counted from `1` over the whole tape, then a colon, then the piece, with no spaces added: `1:come-h`. An empty telegram still takes one line, such as `3:`.

The script around the function is written for you: it reads `n` and `w` and sends the next `n` lines into `print_tape`.
