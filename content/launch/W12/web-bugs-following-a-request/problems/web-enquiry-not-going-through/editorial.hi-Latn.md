## Humne kya dekha

Page kehta hai "Something went wrong". Ye words server ke hi hain, `server.js` ke aakhri function se. Yaani request pahunchi, aur kaam karte waqt server toota. Status `500` hai, `404` ya `400` nahi.

## Agla sawaal

Har `500` ki ek kahani hoti hai, aur wo log me hoti hai:

```
POST /api/enquiries
TypeError: Cannot read properties of undefined (reading 'replace')
    at tidyPhone (.../lib/phone.js:3:23)
    at .../routes/enquiries.js:16:17
    at Layer.handleRequest (.../node_modules/router/lib/layer.js:169:33)
```

Ise upar se padho. Pehli line batati hai **kya** hua: koi cheez `undefined` thi, aur humne us par `.replace` chalaya. Agli lines batati hain **kahan**, sabse naya call pehle. `node_modules` wali lines chhod do, apni files wali dekho.

- `lib/phone.js:3` par ye toota. Par `tidyPhone` wahi karta hai jo use diya jaaye: use kuch mila hi nahi.
- `routes/enquiries.js:16` ne use khaali haath bheja. Wo line `req.body.mobile` padhti hai.

Ab doosra sira dekho. `public/enquiry.js` `name`, `phone` aur `course` bhejta hai. `mobile` kahin nahi hai. JavaScript me jo field nahi hai wo error nahi, `undefined` hai, aur wo aage chalta rehta hai jab tak koi use istemaal na kare.

## Theek kaise kiya

Ek hi cheez ke do naam the, dono taraf alag. Report kehti hai ki jo bheja jaata hai wo waisa hi rahe, isliye server page ka word seekhta hai:

```js
const phone = tidyPhone(req.body.phone);
```

## Jo repair sirf sahi lagte hain

- **`tidyPhone` ko chup karana**, `(text ?? "")` se. Error gaya aur phone number bhi: pehli enquiry khaali phone ke saath save hoti hai, doosri "already in our list" kehkar mana ho jaati hai. Jo line tooti, galti aksar us line me nahi hoti.
- **Page par field ka naam badalna.** Hamara page chal gaya, par `phone` bhejne wali har doosri site ab bhi mana hoti hai.
- **Sahi field padhna, par sirf space hatana.** `98450 12345` ab chalta hai, par `+91 98450-12345` doosra phone bankar save hota hai. Jo safai pehle se thi, uski wajah thi.

## Agli baar jaldi kaise dikhe

Network panel kholo aur jo body gayi use us line ke saath rakhkar padho jo use padhti hai. Jab dono taraf ek hi naam chahiye, body ko ek jagah, darwaaze par hi check karo, aur jo field nahi hai uska naam lekar `400` do. Tab ye bug Monday subah hi "phone is missing" bol deta.

[[code-tabs]]
