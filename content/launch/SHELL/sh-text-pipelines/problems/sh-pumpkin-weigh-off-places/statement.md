At the harvest fair every farmer brings one pumpkin. The **place** of a farmer is `1` plus the number of pumpkins that are **strictly heavier**. So two equal pumpkins share a place, and the places after them are skipped: `1, 2, 2, 4`.

**Write the function `winners`.** It gets `k` as `$1` and reads lines `name weight` from standard input. Print `place name weight` for **every** farmer whose place is at most `k`.

Print heavier pumpkins first. Farmers with equal weight go in the order of their names, compared byte by byte, so capital letters come before small letters.

The script around the function is written for you. It reads `n` and `k` and then calls `winners "$k"`.
