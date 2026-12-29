Tape roll ki ek length `L` aise chuno ki saare parcels seal karne ka total kharcha sabse kam ho.

- `n` parcels tay kram me seal hote hain. Parcel `i` ko `a[i]` metre tape ek hi tukde me chahiye.
- `L` poora number hai, sabse bade `a[i]` se kam nahi.
- Pehla roll parcel 1 se pehle lagta hai. Bachi tape agle parcel ke liye kaafi ho to wahi use hoti hai. Nahi to bacha hissa phenk kar naya roll lagta hai. Kram kabhi nahi badalta.
- Ek roll `L + F` rupaye ka hai. Roll holder ke `H × L` rupaye ek baar lagte hain.
- `r` rolls par total `r × (L + F) + H × L` hai.

**Sabse chhota total batao, aur wo sabse chhota `L` jisse ye milta hai.**

Function `bestRoll(n, F, H, a)` likho (Python aur C me: `best_roll`) jo ye do numbers lautaye.
