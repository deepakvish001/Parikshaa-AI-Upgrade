## Idea

"Is request ke paas key hai?" ye sawaal kai jagah poochha jaata hai, isliye use ek baar likho, apne alag function me. Farak sirf itna hai ki **use kahan lagate ho**: address ke saath `app.use` use site ke poore ek hisse ke aage lagata hai, aur route me address aur aakhri function ke beech uska naam use sirf us ek route ke aage lagata hai.

## Ek-ek kadam

**1. Function.** `req.get("X-Staff-Key")` ko `process.env.STAFF_KEY` se compare karo. Alag hon to `401` do aur ruk jao. Nahi to `next()`.

**2. Poora kitchen.** `app.use("/kitchen", staffOnly)` kitchen ke routes ke upar hota hai. Express address ke poore hisse compare karta hai: `/kitchen` aur `/kitchen/attic` match hote hain, `/kitchen-tour` nahi. Wo capital aur small letters me farak bhi nahi karta, jaise routes nahi karte.

**3. Ek route.** `app.delete("/orders/:id", staffOnly, …)` functions ko left se right chalata hai. Usi address par `GET` ek alag route hai aur khula rehta hai.

## Aam galtiyan

- **`req.path.startsWith("/kitchen")`** akshar compare karta hai, poore hisse nahi, aur tour ko bhi band kar deta hai. `"/kitchen/"` likhne se tour khul jaata hai, par `/Kitchen/stock` bhi: route capital letters le leta hai, aapka comparison nahi. Jaise Express darwaze ke liye address compare karta hai, taale ke liye bhi use hi karne do.
- **Kitchen ke har route par alag se key.** Tab bina route wala address ajnabi ko `404` kehta hai, aur bata deta hai ki kaun se addresses hain. Agla route aap bhool bhi sakte ho.
- **`app.use("/orders", staffOnly)`** `GET` ko bhi band kar deta hai, aur customers apna order nahi dekh paate.

## Poora solution

[[code-tabs]]
