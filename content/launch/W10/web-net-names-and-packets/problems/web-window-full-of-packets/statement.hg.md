Gaon ke kuein par baaltiyan logon ki line se hokar tanki tak jaati hain. Kuein wala aadmi har baalti ki khabar ka intezaar nahi karta: kai baaltiyan ek saath raaste mein ho sakti hain, par ek tay ginti se zyada kabhi nahi. Computer bhi **packets** isi tarah bhejta hai, aur wo ginti uski **window** hai.

Sender ke paas receiver ke liye packets `1` se `n` hain. Time ticks mein chalta hai: `0, 1, 2, …`.

- **Raasta** `d` ticks ka hai. Tick `x` par bheja packet `x + d` par pahunchta hai, aur us waqt bheja jawab sender ko `x + 2d` par milta hai. Jawab kabhi nahi khote.
- **Khona.** Saari sendings gini jaati hain, pehli aur dobara wali saath mein: 1st, 2nd, 3rd, … Ek list batati hai ki kaunsi sendings kho jaati hain. Wo kabhi nahi pahunchti.
- **Receiver** har aaya hua packet rakhta hai, aage wala bhi jab pehle wala missing ho. Har aane wale packet par, dobara aaye par bhi, wo ek **acknowledgement** bhejta hai: sabse chhota packet number jo uske paas abhi nahi hai (sab ho to `n + 1`).
- **Sender** `base` jaanta hai, yaani ab tak mila sabse bada acknowledgement, shuru mein `1`. `base` se pehle ke packets ho chuke. Jo packet kam se kam ek baar bheja gaya aur abhi hua nahi, wo **open** hai. Naye packets kram se jaate hain, aur sirf `base + w` se chhote packets bheje ja sakte hain.
- **Ek timer.** Wo ya to off hai, ya yaad rakhta hai ki kis tick par start hua. Shuru mein off hai.

Har tick mein ye hota hai, isi kram mein:

1. Receiver ke paas packet pahunche to wo upar ki tarah jawab deta hai.
2. Sender ko `base` se bada acknowledgement mile to `base` uski value le leta hai. Ab `base` `n + 1` hai to sab isi tick par khatam. Warna packets open hon to timer abhi phir se start hota hai, aur koi open na ho to off. Jo acknowledgement bada nahi hai wo kuch nahi badalta.
3. Sender zyada se zyada ek packet bhejta hai:
   - Timer on hai aur `limit` ya usse zyada ticks pehle start hua tha, to wo packet `base` dobara bhejta hai, sirf wahi ek, aur timer abhi phir se start karta hai.
   - Warna, naya packet bacha ho aur window ijaazat de, to agla naya packet bhejta hai. Timer off ho to abhi start hota hai.

**`runWindow(n, w, d, limit, lost)` likho.** `lost` sending numbers ka array hai, badhte kram mein. `[tick, sent, most]` return karo: jis tick par sab khatam hua, kul kitni sendings hui, khoyi hui bhi, aur kisi bhi tick ke ant mein open packets ki sabse badi ginti.

Asli TCP bytes ginta hai, apni window hamesha badalta rehta hai aur intezaar ka time double karta hai; yahan dono fix hain. Function ke aas paas ka program cases padhta hai aur print karta hai.
