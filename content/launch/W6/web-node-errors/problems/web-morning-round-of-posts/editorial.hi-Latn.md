## Idea

Starter me `try` hai, phir bhi wo kyun mar jaata hai? Wo saari calls shuru karta hai, phir pehli ka intezaar karta hai. Jab wo Tungi ka intezaar kar raha hai, Kalgaon fail hota hai, aur us pal Kalgaon ke promise ko **koi sun nahi raha**. Node ise unhandled rejection kehta hai aur program khatam kar deta hai. `await` ke chaaron taraf ka `try` sirf us promise ko sunta hai jiska abhi await ho raha hai. Isliye har promise ko bante hi koi sunne wala chahiye.

## Ek-ek kadam

**1. Sabko suno.** `Promise.allSettled` har promise ko ek saath sunta hai, aakhri tak rukta hai, aur kabhi reject nahi hota. Wo har call ka ek record deta hai, **calls ke order me**: `{ status, value }` ya `{ status, reason }`.

**2. Error ke peeche ka error.** `connect to 10.4.0.2` nahi batata ki kis post ko call kiya tha. `no answer from Kalgaon` nahi batata ki kyun. Dono rakho:

```js
new Error(`no answer from ${names[i]}`, { cause: answer.reason })
```

Program ki har parat wo jodti hai jo use pata hai, aur `cause` wo bachata hai jo neeche wali parat ko pata tha, uske code aur stack ke saath. Node poori chain print karta hai.

**3. Kai errors ek saath batana.** Throw ek hi cheez ho sakti hai. `AggregateError` isi ke liye bana ek `Error` hai: `errors` me list, aur sabke liye ek message.

## Aam galtiyan

- **`Promise.all`.** Wo pehli failure par hi reject ho jaata hai, jab doosri lines abhi khuli hain. Engineer ek line theek karta hai aur agli ka pata kal chalta hai.
- **Loop me `await ask(name)`.** Surakshit hai, par tab chaalis posts ek doosre ka intezaar karte hain.
- **`catch` ke andar list me push karna.** Tab order fail hone ka order hota hai, aur roz badalta hai.
- **Cause me sirf `error.message`.** Code aur stack kho jaate hain.

## Poora solution

[[code-tabs]]
