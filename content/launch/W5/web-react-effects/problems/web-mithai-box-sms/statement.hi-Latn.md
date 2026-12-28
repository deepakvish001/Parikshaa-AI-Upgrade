Noor sweets is page par Diwali ke orders leta hai aur har ek SMS se bhejta hai. Page lagbhag chalta hai. Par ek order ke baad naya box ya badla hua number customer ko ek aur message bhej deta hai, aur doosra order kuch nahi bhejta. **`sweet-order.jsx` me component `SweetOrder` ko theek karo.** Baaki files fixed hain. Labels, buttons ke naam aur id `total` waise hi rakho.

- **Order ek baar dabane par ek message jaata hai**, us pal ke order ke saath. Do baar dabane par do message, order wahi ho tab bhi.
- Aur kisi cheez se message nahi jaata: na page shuru hone se, na doosri mithai se, na **One more box** ya **One box less** se, na **Mobile** me kisi key se.
- `sms.js` ka `sendSms(mobile, text)` Mobile wale number par ek message bhejta hai. Text hai `Order: 2 boxes of Besan laddu, ₹480`, ya ek box ho to `Order: 1 box of Besan laddu, ₹240`.
- `#total` hamesha boxes aur daam dikhata hai: `1 box, ₹240`, `2 boxes, ₹480`.

Phone **Messages sent** har bheja message dikhata hai, purana pehle.

**Example.** **One more box** dabao, phir **Order**: phone par ek message hai, `Order: 2 boxes of Besan laddu, ₹480`. **One more box** phir dabao: `#total` kehta hai `3 boxes, ₹720`, aur phone par ab bhi ek hi message hai.
