`m` racks hain, number `1` se `m`, aur shuru me sab khaali. Tumhe time ke order me `q` operations milte hain:

- `1 r` : rack `r` par ek bag rakha jaata hai.
- `2` : **har rack par ek bag** rakha jaata hai.
- `3` : har rack se **saare bags hata diye** jaate hain.
- `4 r` : batao rack `r` par abhi kitne bags hain.
- `5` : batao saare racks par milakar abhi kitne bags hain.

**Type 4 aur 5 ke har operation ka jawab order me do.**

Function `cloakRoom(m, q, ops)` likho (Python aur C me: `cloak_room`) jo ye jawab lautaye. `ops` ki har entry `(type, r)` pair hai, aur types 2, 3, 5 me `r = 0` hai.
