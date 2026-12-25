Ek sheher me `n` ambulances hain jinme radio lage hain. Radio `i` ka ek **channel code** `c[i]` aur ek **strength** `s[i]` hai.

Do radios ke beech ka **gap** `c[i] XOR c[j]` hai. Radio `i` zyada se zyada `s[i]` ka gap sambhaal sakta hai. Do radios **linked** tabhi hain jab **dono** unka gap sambhaal saken, yaani gap `s[i]` se zyada nahi aur `s[j]` se bhi zyada nahi.

**Linked pairs** `i < j` **gino.**

Function `countLinks(n, c, s)` likho (Python aur C me: `count_links`) jo ye count lautaye.
