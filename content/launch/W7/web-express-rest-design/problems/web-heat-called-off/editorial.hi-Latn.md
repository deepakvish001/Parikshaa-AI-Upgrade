## Idea

Heat me do tarah ke badlaav hote hain, aur har ek ka apna roop hai.

**Ek field badalti hai.** Status ek kadam aage jaata hai. Ye `PATCH` hai: "itna hissa naya hai, ye lo". Par status koi khula text nahi hai. Wo raaston ka ek chhota naksha hai, aur us par pehra server ka hai.

**Kuch hua hai.** Heat cancel hui, kisi ne ki, kisi wajah se. `DELETE` heat ko hi mita dega, aur `/cancelHeat` ek hukm hai, jagah nahi. Isliye ye ghatna khud ek cheez ban jaati hai, ek **cancellation**. `POST` use banata hai, `GET` use padhta hai, aur wajah ko rehne ki jagah mil jaati hai. Status `cancelled` to bas uska nateeja hai.

## Ek-ek kadam

**1. Raaste data me.** Kiske baad kya aa sakta hai, ye ek object me likha hai:

```js
const next = { planned: "running", running: "finished" };
```

Jis status ki entry nahi hai, `finished` ya `cancelled`, wahan raasta khatam. "Kya ye heat cancel ho sakti hai?" ka jawab bhi yahi object deta hai.

**2. `400` ya `409`.** Do sawaal poocho, ek ke baad ek. *Kya `PATCH` is shabd ko jaanta hai?* `paused` kisi bhi din, kisi bhi heat ke liye galat hai: `400`. *Kya ye heat ki abhi ki haalat me baithta hai?* `finished` sahi shabd hai, par planned heat ke liye abhi jaldi hai: `409`, yaani abhi ki haalat se takraav. Wahi request das minute baad sahi ho sakti hai.

**3. Wahi baat dobara.** Kharab line par referee `running` do baar bhej deta hai. Doosri baar heat waisi hi hai jaisi use chahiye, isliye `200` hi achha jawab hai. Doosri cancellation alag baat hai: uski wajah kuch aur ho sakti hai, aur pehli wajah ko bachna chahiye. Isliye `409`, aur referee pehli wali ko `GET` se padh sakta hai.

**4. Pehle mana karo, aakhir me badlo.** Saare sawaal us pehli line se upar hon jo kuch likhti hai. Tab "kuch nahi badalta" apne aap sach hai, kuch wapas karna nahi padta.

**5. Body shayad aaye hi nahi.** Kuch na bheja ho to `req.body` `undefined` hota hai. `req.body?.status` se wahan `400` jaata hai, crash nahi hota.

## Aam galtiyan

- **Sirf ant wale status rokna.** "Finished nahi, cancelled nahi" itna dekhne se planned heat seedhi `finished` par kood jaati hai.
- **`PATCH` ko `cancelled` likhne dena.** Phir aisi heats milti hain jo bina wajah cancel hain.
- **`400` se pehle `409`.** Jisne wajah bheji hi nahi, use haalat ki baat sunayi jaati hai. Wo use theek karta hai aur phir fail hota hai.

Kaam par aise nakshe ko **state machine** kehte hain. Database me sawaal aur badlaav ek hi kadam me jaate hain, jaise `UPDATE … WHERE status = 'planned'`, taaki do referee dono na jeet jaayein.

## Poora solution

[[code-tabs]]
