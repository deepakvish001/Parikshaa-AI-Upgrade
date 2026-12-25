Ek courier hub me parcels `1` se `n` tak hain aur sabka wazan barabar hona chahiye. **Zyada se zyada ek parcel zyada bhara hua** hai aur baakiyon se bhaari hai. Ho sakta hai koi bhi na ho.

Tumhare paas do palde wala taraazu hai. `weigh(a, b, m)` baayen palde me `m` parcels `a, a+1, ..., a+m-1` rakhta hai aur daayen me `b` se shuru `m` parcels. Baayan palda bhaari ho to `1`, daayan bhaari ho to `-1`, aur barabar hon to `0` lautata hai. Dono groups me koi parcel common nahi hona chahiye aur dono `1..n` ke andar hone chahiye.

**Zyada bhara parcel batao, aur koi na ho to 0 lautao.** Maan lo `q` wo sabse chhota number hai jiske liye `3^q ≥ n + 1`. `weigh` ko zyada se zyada `q` baar call kar sakte ho; ek aur call par `Too many weighings` print hota hai aur program ruk jaata hai. Niyam todne wali call par `Bad weighing` print hota hai.

Function `heavyParcel(n)` likho (Python aur C me: `heavy_parcel`).
