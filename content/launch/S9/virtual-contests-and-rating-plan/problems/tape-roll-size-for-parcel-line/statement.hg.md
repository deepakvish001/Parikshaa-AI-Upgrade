Ek packing line `n` parcels ko tay kram me seal karti hai. Parcel `i` ko `a[i]` metre tape ek hi tukde me chahiye. Tum ek poora number `L` chunte ho, har tape roll ki lambai. `L` sabse bade `a[i]` se kam nahi ho sakta.

Pehla roll parcel 1 se pehle lagaya jaata hai. Agar roll par bachi tape agle parcel ke liye kaafi hai, to wahi use hoti hai. Agar nahi, to roll ka bacha hissa phenk diya jaata hai aur naya roll lagta hai. Parcels ka kram kabhi nahi badalta.

`L` lambai ka ek roll `L + F` rupaye ka hai. Roll holder bhi isi size ka banana padta hai aur ek baar `H × L` rupaye lagte hain. To `r` rolls par total `r × (L + F) + H × L` hai.

**Sabse chhota total batao, aur wo sabse chhota `L` jisse ye milta hai.**

Function `bestRoll(n, F, H, a)` likho (Python aur C me: `best_roll`) jo ye do numbers lautaye.
