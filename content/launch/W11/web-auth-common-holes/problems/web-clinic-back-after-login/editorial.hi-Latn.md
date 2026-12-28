## Idea

Request ki har cheez bahar ka koi insaan likhta hai, hamare apne form ka hidden field bhi. Yahan aisi do cheezon par bharosa kiya gaya tha: ek **address**, aur ek value ki **shape**.

## Ek-ek kadam

**1. Khula `next` nuksaan kaise karta hai.** Koi Kavita ko hamare asli login page ka link bhejta hai, jiska `next` hamari site ki nakal par le jaata hai. Wo address dekhti hai, address hamara hai, wo login karti hai, aur agla page kehta hai ki password galat tha. Wo use phir likhti hai, ab nakal par. Is chhed ko **open redirect** kehte hain.

**2. Batao ki hamara apna path kya hai.**

```js
const OWN_PATH = /^\/(?![/\\])\P{Cc}*$/u;
const ownPath = (next) => (typeof next === "string" && OWN_PATH.test(next) ? next : "/");
```

`//pharmacy.example` ka matlab hai "protocol wahi, par host ye". Browser address me `\` ko `/` padhta hai, isliye `/\pharmacy.example` bhi wahi cheez hai. Browser tab aur line ke ant ko bhi hata deta hai, to do slash ke beech ka tab gayab ho jaata hai. Express tab ko `%09` likhta hai, jisse nuksaan nahi, par koi doosri library shayad aisa na kare: use yahin rok do. `\P{Cc}` ka matlab hai "koi bhi character jo control character nahi".

**3. Har redirect par ise lagao.** Jo login ho chuka hai aur `/login` kholta hai, use bhi aage bheja jaata hai. Ye doosra raasta chhoot jaana aasaan hai.

**4. Text ko text hi hona hai.** Jahan hum password chahte hain, wahan JSON me object ho sakta hai. Store object ko **shart** samajhta hai: `{"$ne": "x"}` kehta hai "x chhod kar kuch bhi", aur lagbhag har password is par sahi baithta hai. Password jaanne ki zaroorat hi nahi padi. Ise **NoSQL injection** kehte hain. Isliye store se poochhne se pehle shape dekho:

```js
if (typeof email !== "string" || typeof password !== "string") {
  return res.status(400).json({ error: "Email and password must be texts" });
}
```

Form se bhi galat shape aa sakti hai: jo field do baar aaye wo list ban jaati hai.

## Aam galtiyan

- **Sirf `next.startsWith("/")`.** Upar ke dono bure address slash se hi shuru hote hain.
- **`//` ko har jagah mana karna.** `/appointments?back=https://…` ek sahi path hai, aur `/\` phir bhi nikal jaata hai.
- **`next.includes("clinic.example")`.** Ye text kahin bhi ho sakta hai, doosri site ke path me bhi.
- **Sirf password jaanchna.** Email ki jagah shart ho, to ek aam password kisi ka bhi account khol deta hai.
- **`String(email)`.** Ye galat shape ko chhupa deta hai: ek email wali list wahi email ban jaati hai.

Asli app me store password ka sirf dheema hash rakhta. Shape ki jaanch phir bhi rehti hai, filter me jaane wale har field ke liye. `zod` schema ye poori body ke liye ek saath karta hai.

## Poora solution

[[code-tabs]]
