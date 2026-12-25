Godown ki ek row me `n` parcels hain jinke codes `x[1], x[2], ..., x[n]` hain, isi kram me. Scanner ke paas ek secret key `K` hai, ek integer jiske liye `0 ≤ K < 2^30`. Code `x` wale parcel ke liye wo `x XOR K` dikhata hai.

Manager chahta hai ki dikhaye gaye numbers baari-baari upar-neeche hon: pehla doosre se **chhota**, doosra teesre se **bada**, teesra chauthe se chhota, aur aise hi end tak. Barabar padosi allowed nahi.

**Batao kitni keys `K` kaam karti hain, aur sabse chhoti kaam karne wali key.** Agar koi key kaam nahi karti, to jawab `0 -1` hai. Ek hi parcel ho to har key kaam karti hai.

Function `goodKeys(n, x)` likho (Python aur C me: `good_keys`) jo ye do numbers lautaye.
