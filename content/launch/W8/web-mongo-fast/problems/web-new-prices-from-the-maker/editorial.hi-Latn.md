## Idea

Database ka ek chakkar tab bhi time leta hai jab kaam chhota ho. Ek chakkar 2 milliseconds ka ho to ek ke baad ek 600 updates me ek second se zyada sirf intezaar hai. Aur client kholna kisi bhi query se mehnga hai: wo servers dhoondhta hai, connections kholta hai, aur aksar password bhi check karta hai. Isliye ek chakkar me bahut kuch bhejo, aur darwaza ek baar kholo.

## Ek-ek kadam

**1. Pehle list saaf karo.** `new Map(pairs)` har key ki ek value rakhta hai, aakhri wali. Uske baad har part ek hi baar hai, aur ginti par bharosa kar sakte ho.

**2. Ek command, kai updates.** `updateMany` saare documents me ek hi badlaav karta hai. Yahan har part ka apna price hai, isliye `bulkWrite` chhote updates ki list leta hai aur unhe saath bhejta hai. `ordered: false` kehta hai ki kisi update ko pichhle ka intezaar nahi karna, aur ek ke fail hone se baaki nahi rukte.

**3. Result padho.** `matchedCount` matlab kitne mile, `modifiedCount` matlab kitne sach me badle. Jo price pehle se sahi tha use MongoDB modified me nahi ginta, isliye dono ka antar `same` hai.

**4. Anjaan kaun hai?** Result me sirf numbers hain. `_id` par ek `$in` batata hai ki kaun se parts hain.

**5. Promise rakho, client nahi.**

```js
let opening;
opening ??= connect();
const client = await opening;
```

Dekhne aur rakhne ke beech koi `await` nahi hai, isliye doosri request ko pehli ka promise mil jaata hai. `if (!client) client = await connect()` me, pehle client ke khulte-khulte jo bhi aata hai use kuch nahi milta, aur wo ek aur khol deta hai.

## Kaam par

Zyadatar programs apni ek file me ek `MongoClient` banate hain aur use har jagah import karte hain. Client ke paas connections ka pool hota hai (jab tak kuch aur na kaho, zyada se zyada 100) aur wo saari requests me baantta hai. Use program khatam hone par band karo, request ke baad nahi. Agar kholna fail ho sakta hai, to tab rakha hua promise bhool jao, warna baad ki har request ko wahi purana error milega.

Das lakh lines ki list ho to kuch hazaar ke tukde bhejo, taaki poori list kabhi memory me na rakhni pade.

## Aam galtiyan

- **600 `updateOne` par `Promise.all`**: intezaar kam, commands wahi 600.
- Aadat se **`upsert: true`**: list ki ek typing galti naya part ban jaati hai.
- `bulkWrite` ko **khaali list** dena: driver error phenkta hai.

## Poora solution

[[code-tabs]]
