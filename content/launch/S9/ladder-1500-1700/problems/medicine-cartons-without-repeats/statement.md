A pharmacy packs `n` strips into cartons. The strips come on a belt, and strip `i` holds medicine number `c`. Each carton takes a block of **neighbouring** strips, and every strip goes into exactly one carton.

A carton is allowed only if:
- it has **at least** `L` strips, and
- it has no two strips of the same medicine.

**Count the ways to pack all strips.** Two ways differ if some carton starts at a different strip. Print the count modulo `1000000007`.

Write the function `countPackings(n, L, c)` (in Python and C: `count_packings`) that returns it.
