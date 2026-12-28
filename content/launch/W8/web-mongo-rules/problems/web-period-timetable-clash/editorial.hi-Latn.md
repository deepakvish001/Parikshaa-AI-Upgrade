## Idea

Rule ye nahi hai ki "teacher ek baar". Rule hai "teacher **is din ke is period me** ek baar". Isliye unique index teen fields par ek saath hota hai: `day`, `period` aur `teacher`. Do documents tabhi takraate hain jab teeno barabar hon. Room aur class ka rule bhi aisa hi hai, aur har rule ko apna index chahiye: teen rules, teen indexes.

[[code-tabs]]

## Busy kya hai?

Error ka `code` 11000 hota hai, aur uska `keyPattern` us index ki key hai jisne mana kiya, jaise `{ day: 1, period: 1, teacher: 1 }`. `day` aur `period` teeno me hain, isliye unse kuch pata nahi chalta. Teesra field hi jawab hai.

Teacher aur room dono busy hon to database us pehle index par ruk jaata hai jo mana karta hai, aur sirf usi ka naam batata hai.

## Badlaav bhi rule tod sakta hai

Unique index har write par nazar rakhta hai, sirf inserts par nahi. Jab `updateOne` kisi entry ko busy period me le jaana chahe, to wo bhi wahi error 11000 throw karta hai, aur document bilkul waisa hi rehta hai. Isliye `add` aur `move` ko ek hi tarah sambhalna hai, aur dono ke liye ek chhota function kaafi hai.

## Aam galtiyan

- **Paanchon fields par ek index.** Wo sirf entry ki hoobahoo copy ko mana karta hai. Usi teacher ke saath doosri class ek alag document hai, isliye andar aa jaati hai.
- **Bina `day` ka index.** Tab jo teacher Monday ko period 2 lete hain, wo Tuesday ko period 2 kabhi nahi le paayenge.
- **`keyPattern` ki pehli key.** Yahan wo `day` hai, aur "din busy hai" sun kar kisi ka kaam nahi banta.
- **Error sirf `add` me catch karna.** Database timetable ko tab bhi bachata hai, par entry move karne wale ko `500` dikhta hai.
