There are `n` tokens in a row, and token `i` carries the number `a[i]`. For a window, you put the tokens from position `l` to position `r` into a box. Then, while the box has two or more tokens, you take out any two, with numbers `x` and `y`. You throw them away and put in one new token. Its number is either `x + y` or `|x − y|`, and you may choose this each time.

**For each window, find whether the number on the last token is odd or even.** The choices never change this. Every window starts again from the original row.

Write the function `lastTokenParity(a, queries)` (in Python and C: `last_token_parity`) that returns a string with one letter per window: `O` for odd, `E` for even.
