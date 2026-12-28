## Idea

API ko programs padhte hain, aur program ko **ek niyam chahiye, teen nahi**. Har sahi jawab me `data` ho aur har galat jawab me `error`, to caller jawab kholne ka code ek hi baar likhta hai. Saara paisa `amountPaise` ho aur har time apna zone saath laaye, to kisi ko ye nahi poochna padta ki wo kis route par hai.

## Ek-ek kadam

**1. Lifaafe ki ek jagah.** Do chhote functions saare jawab banate hain. Route is roop ko bhool nahi sakta, kyunki wo use likhta hi nahi:

```js
const send = (res, data) => res.json({ data });
const notFound = (res, message) => res.status(404).json({ error: { code: "not_found", message } });
```

`code` programs ke liye hai aur hamesha wahi rehta hai. `message` logon ke liye hai, uske words badal sakte hain.

**2. Har cheez ki ek jagah.** `toPrize` aur `toPayment` row ko us roop me laate hain jo caller dekhta hai. List aur akela prize, dono wahi `toPrize` use karte hain, isliye dono me kabhi fark nahi aata.

**3. Paisa.** Pehle **saare** comma hatao, phir paise me gino. Computer me decimal bilkul exact nahi hote:

```js
0.29 * 100 // 28.999999999999996
```

`Math.round` ise theek karta hai, ek baar, darwaze par hi. Uske baad saara hisaab poore numbers me hota hai.

**4. Time.** `"2026-11-14 09:30"` ye nahi batata ki saadhe nau kahan baje hain. `new Date(text)` us machine ka zone leta hai jis par wo chal raha hai, zyadatar servers par UTC, aur saadhe paanch ghante ka fark aa jaata hai. Ledger India ki baat karta hai, to wahi likh do: beech me `T`, ant me `:00+05:30`. Khaali text koi time nahi, isliye wo `null` banta hai.

**5. Aakhri `app.use`.** Ye na ho to anjaan address par Express HTML ka page bhejta hai, aur caller ka `JSON.parse` wahin gir jaata hai.

## Aam galtiyan

- **`replace(",", "")`** sirf pehla comma hatata hai. `"1,00,000"` ban jaata hai `"100,000"`, yaani `NaN`, aur JSON use `null` likhta hai.
- **Paise ke liye `Math.trunc` ya `parseInt`**: `28.999…` ka 28 ho jaata hai, aur ek paisa gayab.
- **`toISOString()`** ke ant me hamesha `Z` hota hai, aur time UTC ka hota hai. `Z` ki jagah `+05:30` likh do to wo koi aur hi pal ban jaata hai: ghadi ek jagah ki, zone doosri jagah ka.
- **Jawab me seedha row bhej dena.** Jis din clerk column ka naam badlega, us din har caller toot jaayega.

## Poora solution

[[code-tabs]]
