## Idea

Routes ko galat request kabhi dikhni hi nahi chahiye. Isliye saari checking unke aage ek jagah aa jaati hai: ek middleware, jise niyam bataye jaate hain aur jo saaf data aage deta hai. Sawaal do hain. **Kisi bhi** niyam ke saath middleware kya karega? Aur naye official aur badlaav ke niyam ek jaise kaise rahein, jabki na bheji gayi field ka matlab dono me alag hai?

## Ek-ek kadam

**1. Function jo middleware banata hai.** `validate(schemas)` har route ke liye ek baar chalta hai, shuru me. Wo jo function lautata hai wo har request par chalta hai, isliye `valid` aur `errors` usi ke **andar** bante hain. Bahar bani list sab callers ki saajhi ho jaati.

**2. Pehle jama karo, phir jawab do.** Jin hisson ka schema hai un par chalo. Saaf data `valid` me, galtiyan `errors` me:

```js
errors.push(...sent.error.issues.map((issue) => ({ at: [part, ...issue.path].join("."), message: issue.message })));
```

Path khaali ho to sirf `body` banta hai, theek waisa jaisa statement maangta hai. Jawab aakhri hisse ke baad hi do.

**3. `req.valid` kyun?** Express 5 me `req.query` ka sirf getter hai: module me `req.query = …` throw karta hai. Apni alag jagah padhne wale ko ye bhi batati hai ki ye data check ho chuka hai.

**4. Fields ke niyam ek, shape do.** `fields` batata hai ki har field kya ho sakti hai, aur usme koi default nahi. `newOfficial` default jodta hai. `officialChange` hai `z.object(fields).partial()`: koi bhi field gayab ho sakti hai, aur jo gayab hai wo gayab hi rehti hai.

Chhota raasta, `newOfficial.partial()`, ek jaal hai. `partial` default ko **nahi** hataata. `{"phone": "9000000009"}` wapas aata hai to usme `role: "helper"` aur `active: true` bhi hote hain, aur umpire helper ban jaata hai.

**5. Badlaav me kuch to badle.** `refine` keys ginta hai. Use data anjaan fields hatne ke baad milta hai, isliye `{"shift": "morning"}` bhi khaali hai.

**6. Address ke text.** `Flag` do words chalne deta hai aur unhe true aur false bana deta hai. Id ko pehle text ki tarah dekhte hain (`/^[1-9]\d*$/`), number uske baad banate hain.

## Aam galtiyan

- **Query ke liye `z.coerce.boolean()`.** Ye `Boolean("false")` jaisa chalta hai, aur uska jawab `true` hai.
- **Id ke liye `z.coerce.number()`.** `1e0` ban jaata hai 1, aur koi official 1 ko badal deta hai.
- **`null` ko "nahi bheja" samajhna.** `{"phone": null}` ek ichchha hai: number hata do.
- **Pehle galat hisse par hi `return`.** Bhejne wala ek cheez theek karta hai aur agli ke liye phir lautaya jaata hai.

## Poora solution

[[code-tabs]]
