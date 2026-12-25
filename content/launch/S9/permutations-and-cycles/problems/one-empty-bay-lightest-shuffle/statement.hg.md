Godown ke ek rack me ek line me `n` shelves hain. `n - 1` shelves par ek ek parcel hai aur ek shelf khaali hai. Shelf `i` wale parcel par label `p[i]` hai, yaani wo shelf jahan use aakhir me pahunchna hai, aur uska wazan `w[i]` hai. Khaali shelf `p[i] = 0` aur `w[i] = 0` se likhi hai. Saare labels alag hain. Isliye theek ek shelf number kisi label me nahi hai: wahi shelf ant me khaali honi chahiye.

Ek hi worker hai. Ek move me wo ek parcel uthakar us shelf par rakhta hai jo abhi khaali hai. Move ki mehnat us parcel ka wazan hai.

**Har parcel ko uske label wali shelf par pahunchane ki sabse kam kul mehnat batao.**

Function `leastEffort(n, p, w)` likho (Python aur C me: `least_effort`) jo ye total lautaye.
