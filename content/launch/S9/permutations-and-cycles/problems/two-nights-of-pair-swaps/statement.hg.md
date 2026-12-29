`n` shelves hain, har ek par ek parcel. Shelf `i` wale parcel ko shelf `p[i]` par hona chahiye, aur saare numbers `p[1..n]` alag hain.

Tumhare paas theek do raatein hain. Ek raat me tum shelves ke kuch jode chunte ho jisme koi shelf do jodon me na ho, aur har jode ke dono parcels ek saath swap karte ho. Bina kisi jode wali raat bhi allowed hai. Doosri raat ke baad har parcel apni shelf par hona chahiye.

**Alag-alag plans gino.** Ek plan yaani pehli raat ke jodon ka set aur doosri raat ke jodon ka set. Do plans alag hain agar pehli raatein alag hon ya doosri raatein alag hon. Raat ke andar jodon ka order, aur jode ke andar shelves ka order, matter nahi karta. Ginti modulo `1000000007` me lautao.

Function `countPlans(n, p)` likho (Python aur C me: `count_plans`) jo ye lautaye.
