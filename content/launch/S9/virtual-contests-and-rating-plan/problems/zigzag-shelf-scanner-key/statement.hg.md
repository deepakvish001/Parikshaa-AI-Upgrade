Batao kitni keys `K` list ko upar-neeche zigzag banati hain, aur sabse chhoti aisi key.

- `n` parcel codes hain `x[1], x[2], ..., x[n]`, isi kram me.
- Key ek integer `K` hai, `0 ≤ K < 2^30`. Code `x` ke liye scanner `x XOR K` dikhata hai.
- Dikhaye numbers baari-baari upar-neeche hone chahiye: pehla doosre se **chhota**, doosra teesre se **bada**, teesra chauthe se chhota, aise hi aage. Barabar padosi allowed nahi.

**Kaam karne wali keys ki ginti aur sabse chhoti key batao.** Koi key kaam na kare to jawab `0 -1` hai. Ek hi parcel ho to har key kaam karti hai.

Function `goodKeys(n, x)` likho (Python aur C me: `good_keys`) jo ye do numbers lautaye.
