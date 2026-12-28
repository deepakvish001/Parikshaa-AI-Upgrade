## Pehle test, phir theek karna

Report batati hai ki logon ne kya dekha. Test use dohrata hai. Theek karne se **pehle** likha test do baatein sabit karta hai: purane code par red matlab tumne report samajh li, naye code par green matlab baat khatam. Baad me likha test kabhi red dekha hi nahi gaya, ho sakta hai wo kuch test hi na karta ho.

Report se facts lo: ek jagah bachi, do log, ek hi pal. Aur: 5 minute baad confirm, uske 15 minute baad dekha.

```js
const answers = await Promise.all([counter.hold("17:00", "Harsh"), counter.hold("17:00", "Kavita")]);
assert.deepEqual(answers.map((answer) => answer.status).sort(), [201, 409]);
```

`sort()` isliye ki do me se pehla kaun hoga, iska waada kisi ne nahi kiya.

## Ghadi test ke haath me

Test ke liye bees minute koi nahi rukta. `mock.timers` asli ghadi ki jagah ek aur ghadi rakh deta hai, jo tumhare kehne par hi chalti hai:

```js
t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-06-12T16:00:00+05:30") });
t.mock.timers.tick(5 * MINUTE);
```

Sirf `Date` lo. `setTimeout` bhi le liya to store apne 10 ms ka intezaar hamesha karta rahega. `t.mock` se test ke baad asli ghadi wapas aa jaati hai. Node 22 ek warning dikhata hai ki ye hissa experimental hai; wo failure nahi hai.

## Dono galtiyan kahan thi

**Mrs Desai.** `confirmed` store me likha to gaya, par `isAlive` sirf hold ki umar dekhta tha. Ek shabd se theek ho jaata hai.

**Aakhri jagah.** Purana code list padhta hai, ginta hai, aur nayi list likhta hai. Jab tak wo store ka intezaar karta hai, doosri request wahi purani list padh leti hai. Dono ek ginte hain, aur dono likhte hain. Isliye har badlaav ko pichhle badlaav ke likhe jaane tak rukna hai:

```js
let last = Promise.resolve();
function inTurn(change) {
  const mine = last.then(change);
  last = mine.catch(() => {});
  return mine;
}
```

Padhna, ginna aur likhna, teeno ek saath `inTurn` me jaate hain. Confirmation bhi list padhta aur likhta hai, isliye wo bhi apni baari leta hai. Warna uski purani list usi pal bane hold ko mita deti hai.

Ye tab tak chalta hai jab tak counter ko ek hi program chalata hai. Kai programs hon to ye kaam database ka hai, transaction ya unique index se.

## Aam galtiyan

- **Doosre ko isliye mana karna ki pehle ka kaam chal raha hai.** Do jagah khaali hon to dono ko milni chahiye.
- **Likhne ke baad ek baar aur padhna.** Beech ka waqt chhota hota hai, aur galti kam dikhti hai par dhoondhna aur mushkil.
- **Sirf wahi theek karna jiska naam report me hai.** Poocho ki wahi kadam aur kahan uthaya jaata hai.

## Poora solution

[[code-tabs]]
