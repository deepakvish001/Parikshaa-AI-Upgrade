## Idea

`$push` sirf jodne se zyada kar sakta hai. Use `$each` ke saath nayi values ki list do, to uske saath madad wale options bhi chalte hain: `$sort` poori list ko kram me lagata hai, aur `$slice` use kaat deta hai. Database hamesha isi kram me kaam karta hai: jodo, sort karo, kaato. Isliye board kabhi zaroorat se lamba nahi hota, aur doosre step ki zaroorat nahi padti.

[[code-tabs]]

## List ke do sire

- `$slice: 5` **pehle** paanch rakhta hai. Bade se chhote me sort karne ke baad yahi sabse achhe hain.
- `$slice: -3` **aakhri** teen rakhta hai. Naye naam ant me judte hain, isliye yahi sabse naye hain, aur aane ke kram me hi rehte hain.

`$sort: { score: -1, name: 1 }` pehle score compare karta hai, bade se chhota. Sirf score barabar ho tab naam dekhta hai, A se Z. Dono lists ek hi `updateOne` me badalti hain, isliye kisi ko kabhi naya `top` purane `last` ke saath nahi dikhta.

## Kuch khota kyun nahi

Ek document ka update database ke liye ek hi kadam hai. Jab aath scores saath aate hain, to wo ek doosre ka intezaar karte hain, aur har ek ko board waisa milta hai jaisa pichhle ne chhoda tha.

## Aam galtiyan

- **Padho, badlo, wapas likho.** Aath teachers wahi purana board padhte hain, har ek apna score jodta hai, aur har ek poora board likh deta hai. Aakhri wala jeet jaata hai; baaki scores gayab.
- **`$sort` me doosri key nahi.** Tab barabar scores ka kram is par tika hai ki pehle kaun aaya, aur paanchvi jagah bhi.
- **`last` ke liye `$slice: 3`.** Ye sabse purane teen rakhta hai, aur koi naya naam kabhi andar nahi aa paata.
- **`$sort` ke bina `$slice`.** Bhare hue board par naya score chhatha hota hai, isliye kat jaata hai, chahe wo sabse achha ho.
