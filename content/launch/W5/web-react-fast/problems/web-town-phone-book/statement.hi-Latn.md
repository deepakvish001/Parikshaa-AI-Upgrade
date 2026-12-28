Sitapuri ki phone book chalti hai, par purane phone par letters der se aate hain: har letter tab tak rukta hai jab tak naamo ki lambi list taiyaar na ho jaaye.

**`phone-book.tsx` ko aise badlo ki letters kabhi list ka intezaar na karein.** Baaki sab files fixed hain. `NameField`, `NameList`, texts, ids aur labels wahi rakho.

- **Pehle letter.** Jab koi likh raha ho, naya letter page par apni list se pehle aata hai.
- **Purani list par nishaan.** Jab tak list pehle wale letters ki hai, `#results` par `aria-busy="true"` hota hai aur wo halka dikhta hai. Baaki har samay us par `aria-busy="false"` hota hai.
- **Sahi list turant baad.** Wo aakhri letter ke aadhe second ke andar aa jaati hai, aur ek letter list ko ek hi baar draw karta hai.
- **Note pad alag hai.** `Note` naam ko pad ke end me likhta hai, sirf ek baar. `Rub all out` pad ko khaali karta hai. Dono me se koi list ko draw nahi karta.

Gehre rang ka panel tumhare liye yahi dekhta hai: uske pehle do numbers 0 hi rehne chahiye. `Count from here` unhe phir se shuru karta hai.

**Example.** `Count from here` dabao aur `meera` likho: page kehta hai `30 of 1500 names`, panel `Letters that waited for the list: 0`. Ab phir `Count from here` dabao aur Meera Rao ko note karo. Wo pad par hai, aur `Lists drawn` ab bhi 0 hai.

Type error ke saath Submit pass nahi hota.
