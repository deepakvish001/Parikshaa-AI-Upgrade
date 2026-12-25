Surat ke ek dispatch counter par parcels ka ek dher hai. Couriers Asha aur Bala baari-baari ek batch le jaate hain. Allowed batch sizes `sizes` ke `m` alag numbers hain. Ek extra niyam hai: **courier wahi size nahi le sakta jo doosre courier ne theek pehle liya tha.** Jis courier ke paas apni baari par koi allowed batch nahi, wo haar jaata hai. Dono apna best khelte hain.

Tumhe `q` situations milti hain. Har ek me `n` (bache parcels) aur `last` (theek pehle liya gaya size, ya `0` agar abhi kuch nahi liya gaya) hai. **Har situation ke liye wo sabse chhota batch size batao jise lekar chalne wala courier pakka jeet sake.** Agar koi batch aisa nahi, to jawab `-1` hai.

Function `bestBatch(sizes, queries)` likho (Python aur C me: `best_batch`).
