Reservation chart me ek coach ke berths ek line me dikhte hain, number `1` se `n`. Ye ek string `chart` hai: `.` matlab berth khaali hai aur `X` matlab booked.

Coach `c` berths wale compartments me bata hua hai: berths `1` se `c`, phir `c+1` se `2c`, aur aage aise hi. Aakhri compartment me kam berths ho sakte hain.

`k` logon ki family ko lagataar number wale `k` berths chahiye, **sab khaali aur sab ek hi compartment me**. Har choice apne pehle berth se pehchani jaati hai. Alag pehle berth wali choices alag hain, chahe unke kuch berths common hon.

**Possible choices gino, aur sabse chhota pehla berth batao.** Agar koi choice nahi hai, to count `0` aur berth `-1`.

Function `familySpots(chart, c, k)` likho (Python aur C me: `family_spots`) jo count aur pehla berth lautaye.
