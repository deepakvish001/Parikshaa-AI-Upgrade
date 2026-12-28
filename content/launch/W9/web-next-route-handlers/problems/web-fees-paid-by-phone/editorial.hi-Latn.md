## Request jo club me kisi ne nahi bheji

Kisi doosri company ke server se aayi aisi call ko **webhook** kehte hain. Uske peeche na visitor hai, na cookie, na form, isliye ye route handler ka kaam hai. Uska address zyada din secret nahi rehta, aur jise mil jaaye wo jo chahe bhej sakta hai. Isliye seal.

Seal ek HMAC hai: text ka aur ek aise shabd ka jod jo sirf dono taraf ko pata hai. Jise shabd nahi pata wo seal bana nahi sakta, aur jo text ka ek letter badle wo use bigaad deta hai.

## Text waisa hi jaisa aaya

```ts
const text = await request.text();
```

Sabse zaroori line yahi hai. `request.json()` ek object deta, aur object bhool chuka hota hai ki use kaise likha gaya tha. `JSON.stringify` use phir likhta hai, apne tareeke se: do spaces ke bina, line breaks ke bina, `1200.0` ki jagah `1200`. Insaan ke liye message wahi hai, seal ke liye doosra. Ye jaal bura hai, kyunki tumhare apne tests me sab chalta hai, jahan tumne khud `JSON.stringify` ka text bheja.

Isliye: ek baar padho, text ki tarah. Seal jaancho. Phir usi text ko `JSON.parse` karo. Route handler me koi body parser nahi hota jise band karna pade, isliye beech me kuch nahi aata.

## Compare karna

`===` bhi sahi jawab deta. Par wo pehle alag sign par ruk jaata hai, aur theory me usme laga waqt hamla karne wale ko batata hai ki kitna sahi tha. `timingSafeEqual` hamesha sab kuch dekhta hai, par lambai alag ho to throw karta hai, isliye pehle lambai.

## Do baar aana aam baat hai

Service hamare jawab ka kuch second wait karti hai. Theek tabhi line toot jaaye to use pata nahi ki message hamare paas hai ya nahi, aur wo phir bhejti hai. Ye sahi hai: message do baar aana na aane se behtar hai. `id` batati hai ki ye wahi hai. Asli database me us par ek unique index ye kaam karta hai, ek hi pal me aaye do ke liye bhi.

Isi wajah se hum us khabar ka jawab bhi 200 dete hain jo hame nahi chahiye. 400 ka matlab hota "phir bhejo", kai din tak.

## Jaldi jawab do

Message rakhte hi jawab de do. Jo pehle thank-you mail bheje aur baad me jawab de, use message doosri baar milta hai.

[[code-tabs]]
