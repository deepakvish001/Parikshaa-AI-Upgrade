Ek pharmacy counter `k` kinds ki tablets bechta hai, `1` se `k` tak. Ek poora **prescription** matlab theek `w[1]` tablets kind 1 ki, `w[2]` tablets kind 2 ki, aur aise hi `w[k]` tablets kind `k` ki.

Counter ke log me `n` tablets unke bikne ke order me likhi hain, har ek ka kind.

**Stretch** matlab log me lagataar tablets ka ek hissa. Stretch **clean** hai agar kisi poore number `t ≥ 1` ke liye usme theek `t` poore prescriptions hon: har kind `j` ke liye kind `j` ki theek `t · w[j]` tablets. Stretch ke andar order se fark nahi padta.

**Clean stretches gino.** Do stretches alag hain agar unka start ya end alag jagah ho.

Function `countStretches(n, k, w, a)` likho (Python aur C me: `count_stretches`).
