A city has `n` ambulances with radios. Radio `i` has a **channel code** `c[i]` and a **strength** `s[i]`.

The **gap** between two radios is `c[i] XOR c[j]`. Radio `i` can handle a gap of at most `s[i]`. Two radios are **linked** only when **both** of them can handle their gap, that is, the gap is at most `s[i]` and at most `s[j]`.

**Count the linked pairs** `i < j`.

Write the function `countLinks(n, c, s)` (in Python and C: `count_links`) that returns this count.
