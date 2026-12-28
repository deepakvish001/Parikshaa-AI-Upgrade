## Maine kya dekha

Maine lists ko jitna chhota ho sake utna chhota kiya. Ek sahi row: jawab aaya. "Rhododendron" wali ek row: pahiya. `31/10/2026` wali ek row: connection toot gaya, aur log `RangeError: Invalid time value` par khatam hua.

Yaani do galtiyan hain, aur har ek ke liye ek hi row kaafi hai.

## Pahiya

Jo request kabhi khatam nahi hoti, uske code me koi aisa raasta hota hai jo jawab bhejta hi nahi. Jawab kahan se jaata hai? `lists.js` me, `next()` se, jab `done` `rows.length` tak pahunch jaaye. To maine row ke har raaste par chal kar poocha: kya ye khud ko ginta hai?

```js
if (found === undefined) {
  refused.push({ row, why: "No such room" });
  return;
}
```

Ye nahi ginta. Kuch lines upar baaki mana karne wale raaste `return next()` par khatam hote hain. Ek row bina gine reh jaati hai, `done` ek kam par ruk jaata hai, aur jawab kabhi nahi jaata. **Khaali** list ka ant bhi yahi hai, doosre raaste se: koi row nahi, to `next` koi bulata hi nahi.

## Site jo chali gayi

`daysAfter("31/10/2026", 2)` aisi date banata hai jo date hai hi nahi, aur `toISOString` throw karta hai. Zyada tar routes me Express ise pakad kar `500` de deta. Yahan wo line us function ke andar hai jo `findRoom` ko diya gaya, aur use 20 ms baad ek timer bulata hai. Route kab ka khatam ho chuka. Us call ke aas-paas ab koi nahi hai, isliye error upar tak jaata hai aur Node process rok deta hai, sabke liye.

## Repair

Haath se ginna hi galat gaya tha, isliye maine use hata diya. `findRoom` ko promise me lapeta, har row ek function bani jo apna result **return** karti hai, aur ginti `Promise.all` karta hai:

```js
const answers = await Promise.all(rows.map((entry) => addRow(agent, entry)));
```

Ab koi row bhooli nahi ja sakti, khaali list turant poori hoti hai, aur error route tak wapas aata hai. Date ko use karne se pehle dekha jaata hai: sahi roop, aur ghuma kar wapas laane par wahi din, kyunki JavaScript 30 February ko chupchaap 2 March bana deta hai.

## Chhoti repair kam kyun padti hai

- **Loop ke aas-paas `try`** timer ke bulane tak khatam ho chuka hota hai. Wo kuch nahi pakadta.
- **`process.on("uncaughtException")`** server ko chalta rakhta hai, aur phir wo request hamesha latki rehti hai.
- **Ek galat row ke liye poori list mana karna** sahi guests ko kho deta hai.
- **Us ek jagah `next()` lagana** sahi hai, par khaali list ab bhi intezaar karti hai.

## Ise pehle kaise dekhein

Jahan jawab haath se gine jaate hon, wahan ginti se pehle ka har `return` dekho. Aur har naye route ko teen lists bhejo: ek khaali, ek jisme pehli row galat ho, ek jisme aakhri row galat ho.

## Poora solution

[[code-tabs]]
