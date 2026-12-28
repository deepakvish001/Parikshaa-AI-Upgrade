## Pehle maine kya dekha

"Restart ke baad theek" ka matlab hai ki program chalte-chalte koi cheez khatam hoti hai, aur restart use wapas de deta hai. "Shaant Sunday ko zyada chala" ka matlab hai ki baat ghanton ki nahi, requests ki hai. Isliye maine use chalaya aur page ke bagal me `/ops/clients` khula rakha.

Ek sahi lookup: `{"open": 0, "opened": 3}`. List, booking, delivery: har baar `open` wapas 0. Phir maine aisa number likha jo kisi ka nahi, jaise purani kitaab wale log karte the. `404`, bilkul sahi. Par ab `open` 1 tha, aur 1 hi raha.

## Phir maine kya poochha

Aur kaun se jawab ek client peeche chhodte hain? Anjaan number, do baar booking, bina booking ki delivery, -3 ki ginti. Saare inkaar, aur sirf wahi. Paanch ke baad agli request ko `the plan allows 5 clients at once` milta hai, chahe wo kuch bhi maange.

## Galti kahan thi

Har route apna client kholta hai aur use aakhri line par band karta hai:

```js
const { client, db } = await connect();
const consumer = await db.collection("consumers").findOne({ _id: req.params.no });
if (!consumer) return res.status(404).json({ error: "No such consumer" });

await client.close();
```

`return` us line se pehle hi nikal jaata hai. `routes/godown.js` me to dikhne wala `return` bhi nahi: `counted` throw karta hai, aur throw bhi bahar nikal jaata hai.

## Repair

`MongoClient` ek sawaal ke liye ek connection nahi hai. Wo connections ka pool rakhta hai aur poore program ki saari requests ke liye bana hai. Isliye wo ek hi hai, program shuru hote hi khula:

```js
const client = await openClient();

export const db = client.db();
```

Routes `db` import karte hain, aur band karne ya bhoolne ko kuch bacha hi nahi.

## Chhote repair kyun kaafi nahi

- **`finally { await client.close() }`** leak band kar deta hai, aur dukaan ka din achha jaata hai, jab tak bees log ek saath na poochhein: bees clients, aur plan me paanch. Har click par naye connection ka kharcha bhi hai.
- **Ek client, par ek route use ab bhi band karta hai.** Pehle lookup ke baad wo sabke liye gaya.
- **`if (!client) client = await openClient()`.** Pehli bees requests pehla `await` poora hone se pehle aa jaati hain, aur sabko `client` khaali milta hai. Result nahi, promise rakho: `client ??= openClient()`.
- **Sirf bookings aur lookup theek karna.** Shaam ko teen galat ginti, agli subah do, aur hum phir yahin hain.

## Agli baar jaldi kaise dikhe

Jo bhi cheez khulti hai, uske liye poochho ki jawab *nahi* ho to use kaun band karta hai. Aur inkaar wali requests bhejte hue ek number dekho, khule clients: theek app me wo wapas wahin aa jaata hai.

## Poora solution

[[code-tabs]]
