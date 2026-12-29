There are `m` racks, numbered `1` to `m`, all empty at the start. You get `q` operations in time order:

- `1 r` : one bag is put on rack `r`.
- `2` : **one bag is put on every rack**.
- `3` : **every bag is removed** from every rack.
- `4 r` : report how many bags are on rack `r` now.
- `5` : report how many bags are on all racks together now.

**Give the answer to every operation of type 4 and 5, in order.**

Write the function `cloakRoom(m, q, ops)` (in Python and C: `cloak_room`) that returns these answers. Each entry of `ops` is a pair `(type, r)`, with `r = 0` for types 2, 3 and 5.
