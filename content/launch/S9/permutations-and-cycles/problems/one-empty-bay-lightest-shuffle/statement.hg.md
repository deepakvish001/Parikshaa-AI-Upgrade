Ek line me `n` shelves hain. `n - 1` shelves par ek ek parcel hai aur ek shelf khaali hai. Shelf `i` wale parcel par label `p[i]` hai, yaani wo shelf jahan use aakhir me pahunchna hai, aur uska wazan `w[i]` hai. Khaali shelf `p[i] = 0` aur `w[i] = 0` se likhi hai. Saare labels alag hain. Isliye theek ek shelf number kisi label me nahi hai: wahi shelf end me khaali honi chahiye.

Ek move me tum ek parcel uthakar us shelf par rakhte ho jo abhi khaali hai. Move ki mehnat us parcel ka wazan hai.

**Har parcel ko uske label wali shelf par pahunchane ki sabse kam total mehnat batao.**

Function `leastEffort(n, p, w)` likho (Python aur C me: `least_effort`) jo ye total lautaye.
