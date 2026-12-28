Ek mithai ki dukaan har rakhi box ke liye chhota sa tag chhaapti hai. Customer naam likhta hai, aur chhapne se pehle use tag par dekhna chahta hai. Page bana hua hai, par tag abhi sunta nahi. **`gift-tag.jsx` me component `GiftTag` ko chalao.** Baaki files fixed hain. Label aur id `tag-name` waise hi rakho.

- **Tag field ke peeche chalta hai.** Field **Name on the tag** me jo likha hai, wahi `#tag-name` me bhi hai. Wo har key ke saath badalta hai, jab insaan abhi likh hi raha ho.
- **Abhi naam nahi.** Field khaali ho to tag `My brother` kehta hai. Jis field me sirf spaces hon, wo bhi khaali hi gina jaata hai.
- **Field ko chhedna nahi.** Usme text waisa hi rehta hai jaisa likha gaya, spaces ke saath. Naam do shabd ka bhi ho sakta hai, jaise `Rohan Bhaiya`.
- **Clear** field ko khaali karta hai, to tag phir `My brother` kehta hai. Uske baad naya naam likha ja sakta hai.

Yahan bas ek nayi cheez chahiye: ek text field jiska text component ko pata ho.

**Example.** `Meena` likho: tag `Meena` kehta hai. **Clear** dabao: field khaali hai aur tag `My brother` kehta hai.
