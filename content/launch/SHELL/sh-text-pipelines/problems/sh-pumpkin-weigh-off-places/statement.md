**Write the function `winners`** that prints **every** farmer whose place is at most `k`.

It gets `k` as `$1` and reads lines `name weight` from standard input. The **place** of a farmer is `1` plus the number of pumpkins that are **strictly heavier**. So two equal pumpkins share a place, and the places after them are skipped: `1, 2, 2, 4`.

Print `place name weight`. Heavier pumpkins come first. Farmers with equal weight go in the order of their names, compared byte by byte, so capital letters come before small letters.

The script around the function is written for you. It reads `n` and `k` and then calls `winners "$k"`.
