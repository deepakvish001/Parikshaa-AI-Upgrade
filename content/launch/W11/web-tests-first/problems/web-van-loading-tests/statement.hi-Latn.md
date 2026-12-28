`load.js` tay karta hai ki Madurai ki shaam wali van me kaunse parcels jaayenge aur kaunse subah tak rukenge. Wo diya hua hai aur sahi hai. `loadVan(parcels)` `[{ id: "P1", kilos: 40 }, { id: "P2", kilos: 12 }]` jaisi list leta hai, poore kilos me, aur bilkul `{ goes: ["P1", "P2"], waits: [] }` deta hai.

**Iske rules**

- Parcels ek-ek karke dekhe jaate hain, list ke order me.
- Parcel tab jaata hai jab use lekar van me **zyada se zyada 5 parcels** aur **100 kilos** hon. Warna wo rukta hai.
- Ek parcel ruk jaaye to bhi agle dekhe jaate hain: koi halka parcel ja sakta hai.
- Jo parcel akela hi 100 kilos se upar hai wo hamesha rukta hai, van khaali ho tab bhi.
- Dono lists me ids hain, `parcels` ke order me. Dono hamesha hoti hain, khaali hon tab bhi, aur bina parcel wale din bhi.

**`load-test.js` poora karo.** Ek loop `cases` list ki har line se ek test banata hai. Ek line pehle se hai. Lines jodte jao jab tak upar ka har rule jaancha na jaaye.

**Tumhare tests kaise jaanche jaate hain.** Rules maanne wale har `load.js` ke saath wo green hone chahiye, wo kaise bhi likha ho. **Ek bug** wali har copy ke saath, jaise jab van chhatha parcel bhi le le, kam se kam ek test red hona chahiye.
