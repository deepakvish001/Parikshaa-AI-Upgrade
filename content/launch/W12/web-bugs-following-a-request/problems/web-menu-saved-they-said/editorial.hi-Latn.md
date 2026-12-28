## Humne kya dekha

Page kehta hai Saved, aur dish hai hi nahi. Dono me se ek galat hai, aur page wahi dohraata hai jo wo maanta hai. Isliye Shabnam ke Saturday ke dono kaam phir se karte hain, network panel kholkar:

```
POST /api/menu   200   {"error":"The rate is a whole number from 1 to 2000"}
POST /api/menu   409   {"error":"Paneer Tikka is on the menu already"}
```

Dono lines ke baad page Saved kehta hai.

## Agla sawaal

**Pehle status, phir body, phir page.** Kya teeno ek hi baat kehte hain?

| | status | body | page |
|---|---|---|---|
| Phirni, ₹0 | sab theek | mana | Saved |
| Paneer Tikka | mana | mana | Saved |

Doosri row me server sab sahi karta hai. Status aur body dono na kehte hain, aur page phir bhi Saved kehta hai. Yaani page dekhta hi nahi. Pehli row me ek aur gadbad hai: status haan kehta hai aur body na. Yahi Raju ne bataya tha. Uska tablet status par chalta hai, aur use sirf ek baar dhokha hua.

Do rows, do bugs. Sirf Phirni dekhte to ek hi milta, aur shayad pehle galat wala.

## Kahan tha

**Server par,** `routes/menu.js` me. Inkaar bheja gaya, par status kisi ne nahi lagaya, aur tab Express `200` bhejta hai:

```js
if (problem) return res.status(400).json({ error: problem });
```

**Page par,** `public/menu.js` me. Helper `send` body padhkar lauta deta tha, aur dono bulane wale use phenk dete the. Chaunkane wali baat `fetch` me hai: wo tabhi throw karta hai jab koi jawab aaye hi nahi. `400`, `409`, yahan tak ki `500` bhi ek jawab hai, aur code agli line par chal deta hai. Kisi ko `response.ok` poochhna padta hai, jo 200 se 299 tak true hai:

```js
const answer = await response.json();
return { ok: response.ok, answer };
```

```js
if (!ok) return tell("", answer.error);
```

Ye line `form.reset()` se pehle aati hai, isliye jo likha tha wo rehta hai. Yahi line **Change** button par bhi chahiye.

## Jo repair sirf sahi lagte hain

- **Page par `answer.error` dekhna.** Shabnam khush. Server jis dish ko mana karta hai uske liye ab bhi `200` kehta hai, aur Raju ka tablet tick lagata rehta hai. Har doosra bulane wala bhi, aur har log jo status se errors ginta hai.
- **Sirf page, `response.ok` ke saath.** Sawaal sahi hai, par Phirni ke liye server uska jawab galat deta hai. Saved, ₹0 par.
- **Sirf form.** Badle hue rate ki apni alag call hai, aur wahan khabar ab bhi hamesha achhi hai.
- **Jawab dekhne se pehle `form.reset()`.** Inkaar dikhta hai, aur Shabnam sab dobara likhti hai.

## Agli baar jaldi kaise dikhe

Jo bhi request kuch save karti hai, uska ek inkaar haath se try karo aur teen jagah dekho: status, body, screen. Teeno ko ek hi baat kehni chahiye. Zyadatar log sirf sahi wala case try karte hain, aur usme ye app ekdam theek thi.

Page par saari requests ek hi helper se bhejo aur wahi `ok` dekhe, taaki koi bulane wala bhool na sake. Server par `json({ error` search karo aur dekho ki har ek se pehle status laga ho.

[[code-tabs]]
