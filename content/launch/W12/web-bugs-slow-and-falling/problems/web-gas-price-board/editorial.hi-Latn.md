## Pehle maine kya dekha

Maine board do baar khola.

- Pehli `GET /api/prices`: `200`, aur daam sahi.
- Doosri, ek pal baad: `500`. Terminal me: `TypeError: Body is unusable: Body has already been read`.

Phir maine `/ops/company` dekha. `asked` 1 tha. Yaani doosra board company tak gaya hi nahi. Wo us cheez par fail hua jo **humne khud rakhi thi**.

## App kya rakhta hai

```js
const answer = await fetch(PRICES_URL);
…
known = { at: now(), answer };
```

aur neeche, har board ke liye:

```js
const { date, cylinders } = await known.answer.json();
```

`answer` daam jaisa lagta hai, par wo ek `Response` hai: ek status, kuch headers, aur ek body jo ek hi baar beh kar aati hai. `.json()` us body ko ant tak padh leta hai. Agle `.json()` ke liye kuch bacha nahi, isliye wo error throw karta hai. Das minute baad naya sawaal naya `Response` laata hai, jo phir ek baar padha ja sakta hai. Yahi hai Suresh ji ka "ek baar sahi, phir galat".

## Friday wali baat

Maine company ko `silent` kiya aur board khola. Na jawab, na error, terminal me kuch nahi. Jab request bas latak jaaye, to main poochhta hoon: kaun ruka hai, kiske liye, aur kab tak? Page hamare server ke liye ruka hai, hamara server company ke liye, aur kab tak, ye kisi ne nahi kaha. Akela `fetch` kai minute tak rukega. Hamara stand-in 1.5 second baad khud line kaat deta hai, aur `/ops/company` par `hungUp` 0 se 1 ho gaya: chuppi company ne khatam ki, humne nahi.

Bure din ka raasta pehle se bana tha: `catch` `old` ko set karta hai, aur aakhri daam chale jaate hain. Chup company wahan tak pahunchi hi nahi, kyunki chuppi tab tak error nahi hoti jab tak hum use error na banayein.

## Repair

Sab kuch `ask()` me hai:

```js
const answer = await fetch(PRICES_URL, { signal: AbortSignal.timeout(patience()) });
if (!answer.ok) throw new Error(`The company answered ${answer.status}`);
const { date, cylinders } = await answer.json();
known = { at: now(), date, cylinders };
```

Body ek baar padhi jaati hai, sawaal ke andar hi, aur hum seedha data rakhte hain jise sau board padh sakte hain. `patience()` har sawaal par poochha jaata hai, isliye limit wahi hoti hai jo abhi hai. Signal body par bhi lagta hai: company jawab ke beech me ruke to `answer.json()` bhi kat jaata hai. Aur `known` tabhi badalta hai jab sab theek raha, isliye failure kuch nahi bigaadta.

## Jaldi wale repair kyun kaafi nahi

- **`fetch` aur timer ki race.** `fetch` *pehle* shabd aate hi poora maana jaata hai. Beech me rukne wali company race jeet chuki hai, aur `.json()` tab tak rukta hai jab tak company line na kaate.
- **Har board ke liye company se poochhna.** Na rakha hua `Response`, na error. Par das board matlab das sawaal, aur das minute wali baat gayi.
- **Sawaal ko hi das minute rakhna.** Chhota aur sundar, jab tak koi sawaal fail na ho. Tab failure bhi das minute rakha jaata hai, jabki company wapas aa chuki hai.
- **Khaali list ke saath `200`.** Board theek lagta hai aur kuch nahi dikhata. `503` imaandaari se kehta hai ki hume pata nahi.

## Agli baar jaldi kaise dikhe

Har bahar wali service ko chaar tarah se aazmao: jawab deti hai, fail hoti hai, chup rehti hai, beech me rukti hai. `company.js` jaisa stand-in ho to ye ek minute ka kaam hai. Aur page hamesha **do baar** kholo: pehli baar dikhata hai ki hum la sakte hain, doosri baar ki hum yaad rakh sakte hain.

## Poora solution

[[code-tabs]]
