## Idea

Bundle matlab ek lifaafe me bahut si chhoti requests. Ek status un sabki baat nahi keh sakta, isliye har entry ko apna status milta hai, aur lifaafa kehta hai **`207 Multi-Status`**: "andar dekho". Doosri maang, sab ya kuch nahi, poore bundle ka vaada hai, isliye wahan phir ek hi status kaafi hai.

Dono aasaan ho jaate hain jab do kaam alag rakhe jaayein: bundle ko **parakhna**, jo kuch likhta nahi, aur **save karna**, jo kuch poochta nahi.

## Ek-ek kadam

**1. Lifaafa.** Kya `entries` 1 se 50 ki list hai? Nahi to poore ke liye `400`, register padhne se bhi pehle. Ye limit aapko bachati hai: iske bina ek hi caller desk ko minaton tak ghere rakh sakta hai.

**2. Aisi tasveer se parkho jo badhti rahe.** Register se har event ke liye athletes ka ek `Set` banao. Phir bundle par ek-ek karke chalo:

```js
if (athletes.has(entry.athlete)) return fault(409, …);
if (athletes.size >= seats.get(entry.event)) return fault(409, …);
athletes.add(entry.athlete);
```

Asli kaam aakhri line karti hai. Sahi entry turant apni seat par baith jaati hai, isliye bundle ke andar ka duplicate aur aakhri seat ki ladaai, dono ke liye alag niyam nahi chahiye.

**3. Entry kuch bhi ho sakti hai.** `null`, koi number, koi list. `entry?.athlete` in sab se bach nikalta hai. Ek ajeeb entry se poora bundle `500` nahi hona chahiye.

**4. Pehle faisla, phir ek baar save.** `?all=true` ho aur galti mile to `422` do aur `addEntries` ko bulao hi mat. Kuch wapas nahi lena padta, kyunki kuch likha hi nahi gaya. Warna saari sahi entries ek saath save karo. `index` sahi entries chunne se pehle diya gaya tha, isliye har result ab bhi sahi jagah dikhata hai.

**5. Ek waqt me ek bundle.** `load`, parakhna, `addEntries`, isme 40 ms lagte hain. Is beech jo doosra bundle register padhe, use wahi khaali seat dikhti hai. Isliye ye poora kaam ek line me lagta hai, jahan har bundle apne se pehle wale ka intezaar karta hai:

```js
const mine = last.then(work);
last = mine.catch(() => {});
```

`catch` ki wajah se ek failure ke baad bhi line chalti rehti hai.

## Aam galtiyan

- **Seats ek hi baar ginna, loop se pehle.** Phir paanch entries ek aakhri seat baant leti hain.
- **Sab ya kuch nahi me parakhte-parakhte save karna.** Jawab `422` kehta hai, register kuch aur.
- **`index` sahi entries ki list se lena.** School phir galat athlete ko theek karta hai.
- **`200` aur "3 entries failed".** Kaunsi teen?

Kaam par is line ki jagah database ka transaction hota hai, athlete aur event par unique index ke saath. Memory wali line sirf ek server ko sambhalti hai. Kai APIs aisi list ke saath `200` deti hain; zaroori ye hai ki caller ko pehle se bataya gaya ho ki andar dekhna hai.

## Poora solution

[[code-tabs]]
