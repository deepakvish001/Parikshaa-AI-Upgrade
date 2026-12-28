## Idea

Request do hisson me aati hai: pehle address aur headers, phir body, sirf bytes ki tarah. Pehla hissa Express turant de deta hai. Body ko wo tab tak nahi padhta jab tak aap na kaho, isliye `req.body` ki value `undefined` hai. `undefined` me se `stars` nikaalne par error aata hai, aur Express us error ko `500` bana deta hai.

## Ek-ek kadam

**1. Body ko routes se pehle padho.** `express.json()` bytes padhta hai, JSON ko object banata hai aur use `req.body` me rakh deta hai:

```js
app.use(express.json());
```

Express aapki file ko upar se neeche chalata hai. Ye line us route se upar honi chahiye jise body chahiye.

**2. Bina JSON wali request ka bhi socho.** `express.json()` body tabhi padhta hai jab header me `application/json` likha ho. Khaali request ya `text/plain` par wo kuch nahi karta, aur `req.body` tab bhi `undefined` rehta hai. Bas yahi check karna hai. `400` do aur `return` likho, taaki kuch rakha na jaaye.

## Aam galtiyan

- **Padhne wali line route ke neeche hai.** Route pehle jawab de deta hai, aur wahan body abhi bhi `undefined` hai.
- **`const { stars, note } = req.body ?? {}`** galti ko chhupa deta hai: khaali request bhi ek rating ban kar rakh li jaati hai, jisme kuch nahi hota.
- **`if (!req.body?.stars)`** `0` ko bhi mana kar deta hai, jo yahan sachchi rating hai.
- **`express.json({ type: "*/*" })`** har cheez ko JSON maan kar padhta hai, use bhi jo JSON thi hi nahi.

## Poora solution

[[code-tabs]]

Purane pages `body-parser` package ki baat karte hain. `express.json()` wahi reader hai, aur Express ke saath hi aata hai. Toote hue JSON ko ye khud `400` de deta hai, aapke route tak baat pahunchti hi nahi. Khaali body jo phir bhi khud ko JSON kehti hai, `{}` ban jaati hai; fields ko check karna aage ke ek chapter me aayega.
