Ek tempo driver dukaanon par boxes utaarta hai, paisa leta hai aur apni sheet par remarks likhta hai. **`delivery-sheet.jsx` me component `DeliverySheet` poora karo.** Baaki files fixed hain. Tumhe list `stops` milti hai. Har stop ki ek `shop` aur uske `parcels` hain, aur `price` ek box ka hai.

Body (`tbody`) me **har stop ki do rows hain**, ek ke neeche ek:

1. Class `stop` wali row: dukaan, uske saare boxes (`6`), lene wala paisa (`₹2100`) aur field `<Remark />`, jaise abhi hai.
2. Class `parcels` wali row, jisme poori table jitna chauda ek cell hai. Usme ek `<ul>` hai aur har parcel ka ek `<li>`: `Soap, 4 boxes`, `Sugar, 1 box`. Stop me koi parcel na ho to list nahi hoti, aur cell kehta hai `Only a visit`. Uski pehli row me `0` aur `₹0` hai.

Foot (`tfoot`) me ek row hai: `Total`, id `all-boxes` wala cell aur id `all-money` wala cell (`₹4530`), un saare stops ka jo abhi sheet par hain.

Ek button route ko ulta karta hai, doosra pehla stop hatata hai. **Driver ne jo likha wo apni dukaan ke saath rehta hai**, chahe wo dukaan ab kahin bhi ho.

**Example.** Verma Store ke liye `Gate closed` likho aur route ulta karo. Ab Verma Store aakhri hai, aur `Gate closed` abhi bhi uske field me hai.
