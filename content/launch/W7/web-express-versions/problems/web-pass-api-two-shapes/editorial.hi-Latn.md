## Idea

API ke do version do program nahi hain, ek hi baat ko **kehne** ke do tareeke hain. Pass kya hai aur kya allowed hai, ye ek hi jagah pata hota hai. Har version sirf translate karta hai: andar aate waqt uske shabd hamare shabdon me, bahar jaate waqt hamare uske shabdon me.

## Ek-ek kadam

**1. Har shape ka ek function.** `/v1` pass ke baare me jo bhi kehta hai, ek hi function se nikalta hai, ek pass ho ya list:

```js
const toV1 = ({ id, holder, zones, pricePaise, status }) => ({ id, name: holder, /* … */ });
```

Isme har field ka naam likha hai. `{ ...pass, name: pass.holder }` likhoge to jab bhi koi service me field jodega, purana jawab bhi badh jaayega.

**2. Jo purana shape keh nahi sakta.** `/v1` me ek hi zone ki jagah hai. Do me se pehla dikhana aisa jhooth hai jo kisi ko dikhega bhi nahi. Isliye hum ek sach value chunte hain, `MANY`, aur use likh dete hain.

**3. Andar aane ka raasta.** `Math.round(price * 100)` aur `[zone]`, phir wahi `createPass` jo `/v2` use karta hai. `zone` na ho to `[undefined]` banta hai aur price na ho to `NaN`; service dono ko mana karti hai, isliye niyam ek hi jagah rehte hain.

**4. Error bhi shape ka hissa hai.** Service throw karti hai, aur Express 5 use aage bhej deta hai. Har version ka apna error function hai:

```js
app.use("/v1", tellErrors(({ message }) => ({ error: message })));
```

`app` par kyun, router ke andar kyun nahi? Tooti body `express.json()` me fail hoti hai, kisi bhi router se pehle. Tab Express routers ko chhod kar char parameters wale function dhoondhta hai, aur unke aage laga path tab bhi maana jaata hai.

Kaam par ek din sabse purana version hataya jaata hai. Is dhaanche me uska matlab hai ek router aur do chhote function delete karna.

## Aam galtiyan

- **`/v1` apni list rakhta hai.** Akele dekho to dono version sahi hain. Purani app se kharida pass nayi app me nahi milta.
- **Rupees ko paise samajh kar aage bhejna.** `/v1` wapas `450` padhta hai, sab theek lagta hai, aur `/v2` me pass 450 paise ka dikhta hai.
- **Aakhir me sabka ek error function.** Purani app `error` me text dhoondhti hai, use object milta hai, aur screen par `[object Object]` aata hai.

## Poora solution

[[code-tabs]]
