## Humne kya dekha

Do shaamein, dono baar double payment. Friday ko ek hi key ki do requests ek saath chalin. Hum unhe ek `Promise.all` me bhejte hain:

```
POST /api/payments  201
{"id":"6b328e581c760533c8ea4c50","booking":104,"rupees":25000,"receipt":"AB-7C0C4CBD"}
POST /api/payments  201
{"id":"6b328e581c760533c8ea4c52","booking":104,"rupees":25000,"receipt":"AB-806AFCE0"}
```

Ek key, do receipts. Sunday ke liye ek request bhejte hain, server restart karte hain aur wahi phir bhejte hain: phir do receipts. Aaram ke din doosri request ko pehla jawab milta hai. Yaani server key ko jaanta hai, bas hamesha nahi.

## Agla sawaal

Koi error nahi, log me kuch nahi. Sawaal ye hai: doosri request aane par server kya jaanta hai? `routes/payments.js` me wo `answers.get(key)` padhta hai, bank se poochhta hai, save karta hai, aur tab jaakar `answers.set(key, payment)` karta hai.

- **Friday:** bank 30 ms leta hai. Doosri request `answers` me tab dekhti hai jab pehli abhi bank me hai. Wahan kuch nahi hai, to wo bhi bank chali jaati hai.
- **Sunday:** `answers` memory me ek `Map` hai. Restart use khaali kar deta hai.

Do wajah, ek zaroorat: key ka pata paisa hilne se **pehle** hona chahiye, aur aisi jagah jo **bachi rahe**.

## Theek kaise kiya

Keys database rakhta hai. Key khud `_id` hai, aur ek `_id` ek hi baar ho sakta hai:

```js
const before = await db.collection("keys").findOneAndUpdate(
  { _id: key },
  { $setOnInsert: { booking, rupees } },
  { upsert: true },
);
```

Dekhna aur likhna ek hi step hai. `null` ka matlab: key nayi thi, aur ab hamari hai. Phir teen case bachte hain:

- **Hum pehle hain.** Bank se poochho, payment save karo, jawab key ke saath likh do.
- **Koi humse pehle tha.** Booking ya amount alag: `422`. Warna har 20 ms me phir dekhte hain jab tak jawab na aa jaaye, aur wahi bhejte hain.
- **Bank ne mana kiya.** Key wapas hata do, taaki family baad me try kar sake.

## Jo repair sirf sahi lagte hain

- **Payment par unique key, bank ke baad save.** Ledger saaf hai, ek receipt. Par `charges` collection me do lines hain: doosri request ko tab pata chala jab paisa ja chuka tha.
- **Promise ko `Map` me rakhna.** Doosri request pehli ka wait karti hai. Friday theek ho gaya, Sunday nahi.
- **Mana hone wala case bhoolna.** Key padi rehti hai, jawab kabhi nahi aata, aur family us key se phir pay nahi kar sakti.
- **Wahi booking aur wahi amount, yaani wahi payment.** Uncle aur aunty dono ₹15,000 dete hain, aur sirf ek ka gina jaata hai.

Aur button ko disable karna? User ke liye achha hai, par page khud bhi phir try karta hai.

## Agli baar jaldi kaise dikhe

Jo bhi request paisa hilaati hai, uske liye pehle din do tests likho: wahi request do baar ek `Promise.all` me, aur wahi request restart ke baad. Ginti bank me karo, apni list me nahi. Ek gap yahan khula rehta hai: agar server bank aur save ke beech me band ho jaaye, to kisi ko pata nahi ki kya hua. Asli payment services yahi key khud leti hain. Unhe key bhejo, aur unse poochho.

[[code-tabs]]
