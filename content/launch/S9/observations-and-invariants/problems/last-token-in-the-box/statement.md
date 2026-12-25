A ticket counter has `n` tokens in a row. Token `i` carries the number `a[i]`. The clerk plays with a window: she puts the tokens from position `l` to position `r` into a box. Then, while the box has two or more tokens, she takes out any two, with numbers `x` and `y`. She throws them away and puts in one new token. Its number is either `x + y` or `|x − y|`, and she may choose this each time.

**For each window, find whether the number on the last token is odd or even.** It can be shown that her choices never change this. Every window starts again from the original row.

Write the function `lastTokenParity(a, queries)` (in Python and C: `last_token_parity`) that returns a string with one letter per window: `O` for odd, `E` for even.
