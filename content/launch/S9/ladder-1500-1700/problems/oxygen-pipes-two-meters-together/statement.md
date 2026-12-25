A hospital has `n` wards. Each ward has an oxygen meter. Now ward `i` reads `a[i]`, and it should read `b[i]`. A reading may be negative.

There are `m` control pipes. Pipe `j` joins two different wards `u` and `v`. In one operation you choose a pipe and either **add 1 to both** of its meters or **subtract 1 from both**. You may do any number of operations.

Wards joined directly or through other wards form a **group**. A ward with no pipe is a group of its own. A group is **stuck** if no operations can make all of its meters correct.

**Count the stuck groups.**

Write the function `stuckGroups(a, b, pipes)` (in Python and C: `stuck_groups`).
