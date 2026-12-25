The scorer of a kho-kho match wrote one number for each of the `n` turns: `a[1], a[2], ..., a[n]`. The coach wants to cut this log into **spells**. Each spell is a stretch of turns next to each other, and every turn belongs to exactly one spell.

The **energy** of a spell is the XOR of its numbers. A cut is allowed only if **every** spell has energy at least `K`.

**Find the largest possible number of spells, and in how many ways the log can be cut into that many, modulo `1000000007`.** Two ways differ if some cut is at a different place.

Write the function `bestSpells(a, K)` (in Python and C: `best_spells`) that returns the two numbers.
