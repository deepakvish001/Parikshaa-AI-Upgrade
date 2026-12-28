## Pehle maine kya dekha

Maine page se join kiya, jaise koi bhi volunteer karta, aur seedha-saada `volunteer` bana. Yaani form sahi hai. Ledger bhi sahi hai: volunteer ko wo `403` deta hai.

Par doosri report Network tab me saamne hi thi. Judne ke jawab me paanch fields nahi, saat the: saath me `salt` aur `hash` bhi aa gaye.

## Phir maine kya poochha

Form me role ka koi field nahi hai. Kya **server** ko ye pata hai? Maine wahi bheja jo form bhejta hai, bas ek line zyada:

```js
{ "name": "Test", "phone": "9800000199", "days": "Monday", "password": "long-enough", "role": "storekeeper" }
```

Wapas aaya `"role": "storekeeper"`. Yaani Kunal ko password ki koi chaal nahi chahiye thi. Usne request me ek word zyada likha, aur kitchen ne maan liya.

## Galti kahan thi

Code me us word ka raasta:

1. `routes/volunteers.js` naam, phone aur password dekhta hai, aur phir **poora `req.body`** aage de deta hai: `addVolunteer(details)`.
2. `addVolunteer` use aise jodta hai: `{ id, role: "volunteer", ...details, salt, hash }`. Object me jo baad me aata hai wo jeetta hai, isliye visitor ka `role` hamare wale ko dhak deta hai.

Us spread ke wahan hone ki achhi wajah hai. Shuru me yahi function `data/volunteers.json` padhta hai, aur wahan Sulochana ka role chalna hi chahiye. Function imaandaar hai. Galat hai use kisi ajnabi ka object khilana.

Phir maine baaki files me `req.body` dhoondha, aur `PATCH /api/me` me mila: `{ ...req.me, ...req.body }`. Wahi tohfa, un sabke liye jo pehle se jude hain.

Aur letters ki kataarein? Har route `res.json(volunteer)` se jawab deta hai, yaani poora record. Ye tab tak theek tha jab tak record me password ka hash nahi aaya. Hash aur salt haath me hon to koi bhi ghar baithe laakhon password try kar sakta hai, aur hamare server ko pata bhi nahi chalega.

## Repair

**Andar aate waqt** wahi lo jo chahiye, naam lekar, dono routes me:

```js
const { name, phone, days, password } = req.body ?? {};
const details = { name, phone, days, password };
```

**Bahar jaate waqt** wahi bhejo jo bhejna hai, naam lekar, har route se:

```js
export const shown = ({ id, name, phone, days, role }) => ({ id, name, phone, days, role });
```

Ye ek **naya** object banata hai. Register ka record poora rehta hai.

## Jaldi wale repair kyun kaafi nahi

- **Sirf judna theek karna.** Kunal volunteer ban kar judta hai, aur ek minute baad `PATCH /api/me` se khud ko promote kar leta hai.
- **Sirf list.** Judna, sign in, `/api/me` aur role ka badlaav ab bhi hash bhejte hain.
- **Jawab se pehle `delete volunteer.hash`.** Wo record khud hai, copy nahi. Register se hash chala gaya, aur wo insaan phir kabhi sign in nahi kar sakta.
- **Sirf `role` nikaalna.** Agla koi `id` ya `hash` bhejega. Kya allowed hai uski list chhoti hoti hai aur sahi rehti hai; kya mana hai uski list kabhi khatam nahi hoti.
- **Anjaan fields par `400`.** Kisi aur app me theek hai, par yahan rules kehte hain ki unhe ignore karna hai.

## Agli baar jaldi kaise dikhe

Code me `...req.body` aur `Object.assign(…, req.body)` dhoondho: har ek me ajnabi khud fields ke naam likhta hai. Aur `res.json(` dhoondho jiske andar poora record ho. Phir ek baar Network tab khol kar ek jawab aakhir tak padho, sirf wo hissa nahi jo page dikhata hai.

## Poora solution

[[code-tabs]]
