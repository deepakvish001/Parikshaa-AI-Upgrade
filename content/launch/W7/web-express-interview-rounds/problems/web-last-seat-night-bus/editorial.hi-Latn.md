## Idea

Route me do tarah ka kaam mila hua tha: HTTP me baat karna, aur ye tay karna ki kya bik sakta hai. Tay karne wala kaam apni file me aa jaaye to seats tak ek hi darwaza bachta hai, aur doosri mushkil chhoti ho jaati hai: is darwaze se log **ek ke baad ek** jaayen. Jis service ko store bahar se diya jaata hai, use bina server ke aur test ke liye bane store ke saath bhi chala sakte ho.

## Ek-ek kadam

**1. Niyam jagah badalte hain.** Trip, seats ki ginti, price aur dono writes `book` me le jao. Jo `return res.status(404)` tha, wo ab error hai jisme wajah ka ek word hai:

```js
if (!found) throw refusal("NO_TRIP");
```

Service ko nahi pata ki ye `404` banega. Counter par ticket bechne wala program bhi yahi service use kar sakta hai aur wajah apne tareeke se dikha sakta hai.

**2. Routes patle ho jaate hain.** Har route body dekhta hai, service ko call karta hai aur jawab ko shape deta hai. Phone number yahin chhupta hai, kyunki ye dikhane ki baat hai. Express 5 me `async` route ka reject hua promise error function ke paas jaata hai, isliye codes se status **ek hi** jagah bante hain.

**3. Ek waqt me ek badlaav.** `seatsLeft` padhne aur wapas likhne ke beech intezaar hai, aur us beech doosra khareedar purana number padh sakta hai. Isliye har badlaav pichle badlaav ke promise ka intezaar karta hai:

```js
const mine = last.then(change);
last = mine.catch(() => {});
return mine;
```

Caller ko `mine` milta hai, error ho to error ke saath. Queue apne paas `catch` wali copy rakhti hai. Wo na ho to mana hui ek booking baad me aane wale sab logon ko mana kar degi.

**4. Cancel bhi seats badalta hai.** Wo bhi isi queue me lagta hai, aur booking ko dekhna bhi queue ke andar hota hai. Tab doosre cancel ko kuch nahi milta, aur seats ek hi baar wapas aati hain.

## Aam galtiyan

- **Sirf code ko doosri file me le jaana.** Files achhi dikhti hain, par aakhri seat ab bhi do baar bikti hai.
- **Queue sirf `book` par.** Ek saath do cancel, aur dono ko `204`.
- **`busy` flag jo doosron ko lauta de.** 3 seats khaali hain, 5 log khareedte hain, aur bikti ek hi hai. Intezaar karwana mana karna nahi hai.
- **Aasaan routes me seedha store se padhna.** Phir se do darwaze ho gaye, aur `server.js` kisi doosri service ke saath nahi chal sakta.

Ye queue ek hi process me rehti hai. Jab do servers ek database se bechte hain, to log ye kaam database se karwate hain: ek update jo kahe "seat ho to 1 seat le lo", ya transaction.

## Poora solution

[[code-tabs]]
