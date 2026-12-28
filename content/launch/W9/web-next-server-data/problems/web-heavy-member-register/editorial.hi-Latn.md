## Sabko poochhne do

Chaar baar poochhna rokne ke do tareeke hain. Ek ye ki upar ek baar poochho aur member ko har component se neeche bhejo. Ek level tak chalta hai; jaldi hi har component aise props uthata hai jo wo sirf aage badhata hai, aur layout to apne page ko kuch de hi nahi sakta.

Doosra tareeka: sabko poochhne do, aur poochhna sasta bana do. React ka `cache` yahi karta hai:

```ts
export const getMember = cache(async (id: string) => openRegister(id));
```

`"m-31"` wali pehli call register kholti hai. Wo sirf taiyaar jawab nahi, **promise** hi rakh leti hai. Isliye heading, jo thodi der baad poochta hai jab kitaab abhi khuli hai, usi promise ka wait karta hai. `generateMetadata` ka title bhi wahi baant leta hai.

## Kitni der yaad rakhta hai

`cache` ki yaaddasht ek request ki hoti hai. Page bhej diya gaya, to wo gayi. Yahan theek yahi chahiye:

- Ek page ke andar sab ek hi member dekhte hain, chahe office usi second me naam theek kar de.
- Agle visitor ke liye phir se dekha jaata hai.
- Do visitors kabhi kuch nahi baantte. Private data me ye chhoti baat nahi, niyam hai.

File ke upar rakha `Map` milta-julta dikhta hai par bilkul alag cheez hai. Wo utna jeeta hai jitna server, isliye theek kiya hua naam agle restart tak galat hi rehta hai, aur map har naye number ke saath badhta jaata hai. Requests ke **beech** data rakhna ek alag vishay hai, uske apne tools hain aur apna sawaal: wo purana kab hota hai?

## Ek hi sawaal kise kehte hain

`cache` arguments ko waise compare karta hai jaise `Object.is`. Do barabar texts ek hi hain. Usi waqt bane do objects, `{ id }` aur `{ id }`, ek nahi hain, isliye cached function ko seedhi values do.

Aur function ko **ek hi baar** lapetna chahiye. `getMember` ke andar `cache(async () => openRegister(id))` har call par ek naya function lapetta hai, aur naya function khaali yaaddasht se shuru hota hai.

## Jaan lo

- `cache` server components me aur jo wo call karte hain usme kaam karta hai. Route handler me har call chalti hai.
- Page draw hote waqt same address aur options wala `fetch` pehle se isi tarah yaad rakha jaata hai. `cache` baaki sab ke liye hai: files, databases, koi dheema hisaab.

[[code-tabs]]
