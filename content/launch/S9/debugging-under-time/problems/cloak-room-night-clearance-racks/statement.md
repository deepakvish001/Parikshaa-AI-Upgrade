The cloak room at Jhansi station has `m` racks, numbered `1` to `m`. All of them are empty in the morning. The register then gets `q` lines, in time order:

- `1 r` : one bag is put on rack `r`.
- `2` : a tour group arrives and puts **one bag on every rack**.
- `3` : police check. **Every bag is removed** from every rack.
- `4 r` : report how many bags are on rack `r` now.
- `5` : report how many bags are in the whole room now.

**Give the answer to every line of type 4 and 5, in order.**

Write the function `cloakRoom(m, q, ops)` (in Python and C: `cloak_room`) that returns these answers. Each entry of `ops` is a pair `(type, r)`, with `r = 0` for types 2, 3 and 5.
