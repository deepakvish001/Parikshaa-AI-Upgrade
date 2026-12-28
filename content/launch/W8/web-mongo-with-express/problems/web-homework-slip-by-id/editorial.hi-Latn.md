## Idea

Database aur parent ke beech ek chhota sa translation hota hai, dono taraf.

- **Andar aate waqt** id text hoti hai, kyunki address me sab kuch text hi hota hai. Collection me `_id` ek `ObjectId` hai. Database ke liye ye do alag types hain, isliye ye kabhi barabar nahi hote. Pehle text ko `ObjectId` banao.
- **Bahar jaate waqt** document us shape me badalta hai jiska aapne vaada kiya hai: `_id` ki jagah `id`, `Date` ki jagah seedha din, aur sirf wo fields jo parent dekh sakte hain.

[[code-tabs]]

## Do nahi, teen jawab

`new ObjectId("hello")` error deta hai, aur Express use `500` bana dega. Par server kharab nahi hai, request kharab hai. Isliye pehle `ObjectId.isValid(id)` poochho, aur `400` do.

Theek likhi hui id bhi kisi ki na ho, aisa ho sakta hai. Tab `findOne` `null` deta hai, bina kisi error ke. Yahi `404` hai, aur ise aapko khud dekhna padta hai.

`id: slip._id` me aur kuch nahi karna: `ObjectId` JSON me apne aap apne 24 characters ban jaata hai. `Date` bhi ban jaati hai, par `2026-07-14T00:00:00.000Z` jaisi, isliye hum pehle 10 characters rakhte hain.

## Aam galtiyan

- **`findOne({ _id: req.params.id })`** text ko `ObjectId` se compare karta hai. Har slip "nahi mili" ho jaati hai, aur kyun, ye koi error nahi batata.
- **Koi check hi nahi.** `GET /slips/hello` par `500` aata hai.
- **Sirf 24 characters ginna.** Chaubees baar `z` is test me pass ho jaata hai, phir `new ObjectId` error deta hai.
- **`savedBy` nikaal kar baaki sab bhej dena.** Aaj theek lagta hai. Jis din office `remark` naam ka field jodega, har parent use padh lenge. Jo bahar jaana hai uska naam likho, jo andar rehna hai uska nahi.
