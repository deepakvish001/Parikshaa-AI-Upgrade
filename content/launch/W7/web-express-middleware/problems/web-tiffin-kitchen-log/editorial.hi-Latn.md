## Idea

Middleware request ko andar aate waqt dekhta hai. Status aur time aakhir me hi pata chalte hain, jab kisi route ne, ya khud Express ne, jawab de diya ho. Isliye function ko apna kaam abhi shuru karna hai aur baad me poora karna hai: `res.on("finish", …)` ek function rakh leta hai aur use tab chalata hai jab jawab ja chuka ho.

## Ek-ek kadam

**1. Andar aate waqt.** `const start = now()` middleware ke andar hai, isliye har request ka apna hota hai. Phir `next()`.

**2. Aakhir me.** `finish` ko diya hua function `res.statusCode` aur `now() - start` padhta hai. Ab dono pakke hain, jawab chahe `200` ho, Express ka `404` ho ya `410`.

**3. Address.** `app.use("/old", …)` ke andar Express `req.url` me se `/old` hata deta hai, aur use wapas tabhi lagata hai jab wo function `next()` call kare. Yahan wo jawab de deta hai, isliye aakhir me bhi `req.url` sirf `/pots` hota hai. `req.originalUrl` me se Express kabhi kuch nahi hatata.

**4. Jagah.** Log `express.json()` ke upar hai. Body tooti ho to use padhne wala function request ko wahin rok deta hai, aur jo uske neeche hai use pata bhi nahi chalta.

## Aam galtiyan

- **`next()` ke theek baad line likhna.** `next()` tab laut aata hai jab kitchen abhi kaam kar raha hota hai. Tab log lagbhag har request ke liye `200` aur `0ms` kehta hai.
- **`res.statusCode` andar aate waqt padhna.** Jab tak koi use badle nahi, wo `200` hota hai, isliye log me koi error kabhi nahi dikhta.
- **`req.path`.** Usme na `?` hota hai na uske baad ka kuch.
- **Har route me line likhna.** Tab wo jawab chhoot jaate hain jo koi route nahi deta, aur aap unhi ko dhoondh rahe hote ho.

## Poora solution

[[code-tabs]]

Request bhejne wala jawab jaane se pehle hi connection kaat de to `finish` kabhi nahi aata; `close` hamesha aata hai. Kaam par aisi lines `morgan` package likhta hai.
