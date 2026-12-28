Vasantrao Kadam Paithan me Shri Annakshetra trust ke liye khana banate hain:

> "Ekadashi par, 20 November ko, 412 orders aaye the. Subah paanch baje maine sheet kholi, aur use **gyarah minute** lage; tel jal raha tha! Ek din pehle, tees orders ke saath, wo ek minute se kam me aa gayi thi. Database company likhti hai ki is ek sheet ke liye humne 1,300 baar darwaza khatkhataya aur unse 2023 se ab tak ka har order padhwaya. Maine to sirf ek din maanga tha!"

Aapke paas us hafte ki ek chhoti copy hai.

**App ko kaise chalna chahiye**

- `GET /api/days/2026-11-20/sheet` deta hai `day`, `plates` (sab milakar) aur `orders` token ke hisaab se: `token`, `name`, `dishes` (`name` aur `plates`, jis order me maange gaye) aur `amount`. Jis order me devotee ka number nahi, wo `Guest` hai.
- `GET /api/devotees/304/orders` ek devotee ke orders dikhata hai, naye pehle; anjaan ho to `404`.
- `POST /api/orders` order leta hai: `201` aur uska token. Wo turant sheet par aa jaata hai.
- `GET /ops/meter` batata hai `trips` aur `documentsRead`, `POST /ops/meter/reset` ke baad se. Sheet aur ek devotee ki list, dono **zyada se zyada 5 trips** lete hain, orders kitne bhi hon, aur **har dikhaye order par zyada se zyada 5 documents, plus 10** padhte hain.

`meter.js` company ki apni ginti ki jagah hai: fixed, `public/style.css` ki tarah. Packages: `express`, `mongodb`. Server `process.env.PORT` par sunta hai.

**Wajah dhoondho aur theek karo; baaki har jawab waisa hi rehna chahiye.**
