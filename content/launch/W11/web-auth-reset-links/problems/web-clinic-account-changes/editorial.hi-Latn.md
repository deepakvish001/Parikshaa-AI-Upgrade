## Idea

Session kehta hai: yahan kisi ne kabhi login kiya tha. Wo ye nahi kehta ki computer par **abhi** kaun baitha hai. Din ki list padhna itne bharose par chal sakta hai. Password ya email badalna nahi, kyunki uske baad account usi ka hai jisne badla. Isliye phir se poochho, aur baad me wo sab band karo jo purane secret ne khola tha.

## Ek-ek kadam

**1. Purana password.** Iske bina khule chhode computer par ek minute kaafi hai account le lene ke liye. Galat ho to `403`: hume pata hai kaun login hai, par ye kaam wo nahi kar sakta.

**2. Saare darwaze band karo, phir ek kholo.** Kram ye hai: naya password, links, sessions, is browser ke liye naya session:

```js
await setPassword(req.person.id, newPassword);
await closeLinks(req.person.id);
await Promise.all(mine.map((s) => endSession(s.id)));
await startSession(res, req.person.id);
```

Nayi id kyun? Kisi ne purani copy kar li ho, to wo maalik ke saath andar hi rahega. Links bhi utne hi zaroori hain: kal maanga gaya email badlaav abhi bhi ho jaata, aur phir naya reset link galat mailbox me jaata.

**3. Naya email ek ichha hai.** Chitthi wapas aane tak wo link me rehta hai, insaan ke saath nahi. Isse wo bhi bachta hai jisne address galat likha: wo purane address se login kar sakta hai. **Purane** address par gayi soochna hi maalik ko batati hai ki ye kisi aur ne kiya.

**4. Address khaali hai?** Chitthi aur click ke beech kai minute nikalte hain, aur koi aur wo address le sakta hai. Maangte waqt ka check bahut jaldi hai. Store ko ek hi kadam me faisla karne do, aur uska jawab dekho:

```js
const changed = await changeEmail(link.personId, link.email);
if (!changed) return res.status(409).json({ error: "This email belongs to another account" });
```

Database me ye kaam *unique index* karta hai. `409` sirf use kuch batata hai jo wo mailbox padh sakta hai. `/account/email` chup rehta hai, isliye usse koi addresses try nahi kar sakta.

## Aam galtiyan

- **Is session ko chhod kar sab khatam karna, aur uski id wahi rakhna.** Aadha kaam.
- **Sirf reset links band karna**, aur intezaar karte email badlaav ko bhool jaana.
- **`changeEmail` kya lautata hai, ye na dekhna.** Page kehta hai "ho gaya", aur hua kuch nahi.

Kaam par password badalne par bhi maalik ko soochna jaati hai, galat purane passwords ki limit hoti hai (agla chapter), aur jin accounts me second factor hai wahan wo bhi poochha jaata hai.

## Poora solution

[[code-tabs]]
