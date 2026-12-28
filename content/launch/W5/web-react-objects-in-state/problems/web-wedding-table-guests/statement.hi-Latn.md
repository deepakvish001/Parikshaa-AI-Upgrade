Shaadi me do din bache hain aur ghar wale ab bhi mehmaanon ki jagah badal rahe hain. Page par abhi kisi ko hilaya nahi ja sakta. **`seating.jsx` me component `Seating` ko chalao.** Baaki files fixed hain. Texts aur ids waise hi rakho: `line`, aur `guests-lotus`, `seats-lotus` waghairah.

- **Mehmaan ka naam** us mehmaan ko chunta hai: `aria-pressed="true"`, ek waqt me zyada se zyada ek. Doosra click use chhod deta hai.
- **Move here** chune hue mehmaan ko is table par laata hai, wahan baithe logon ke peeche. Ye disabled hota hai jab koi chuna na ho, jab mehmaan pehle se yahin ho, aur jab saari seats bhari hon. **No table yet** ki koi limit nahi.
- **Close table** table ko hata deta hai. Uske mehmaan **No table yet** ke aakhir me jaate hain, usi order me jisme wo baithe the.
- Move here ya Close table ke baad koi chuna hua nahi rehta.
- **First plan** saari tables aur mehmaan `plan.js` jaise wapas laata hai. Koi chuna hua nahi hota.
- Har table batati hai ki kitni bhari hai: `3 of 4 seats`. Upar ki line kehti hai `9 guests, 2 without a table`.

Ek mehmaan hamesha theek ek hi jagah hota hai.

**Example.** Bittu ko chuno. Marigold bhari hai, isliye uska Move here disabled hai. Jasmine par Move here dabao: wahan Colonel Rao aur Bittu baithe hain, `2 of 4 seats`, aur line kehti hai `9 guests, 1 without a table`.
