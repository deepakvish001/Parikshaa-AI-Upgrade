## Idea

Express me har niyam ki apni jagah hoti hai, aur jagahon ka kram maayne rakhta hai. Jise har request dekhni hai wo pehle (log), phir jo body aur cookie padhta hai, phir routes, aur aakhir me wo function jo error ko jawab banata hai. Mushkil hissa ek hi hai, claim: **dekhna aur badalna ek hi kadam ho**, warna do log dono item ko khaali paate hain.

## Ek-ek kadam

**1. Log.** Request aate waqt uska status pata nahi hota. Response batata hai ki wo kab poora hua:

```js
res.on("finish", () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode}`));
```

Ye `express.json()` se pehle hona chahiye, warna tooti body ka jawab bina line ke chala jaata hai. Ye address likhta hai, body kabhi nahi, isliye pin bahar rehta hai.

**2. Sirf staff.** `req.signedCookies.desk` me value tabhi hoti hai jab signature hamara ho. `req.cookies` me wo hota hai jo client ne likha.

**3. zod se shape.** `z.string().trim().min(1)` gayab title aur sirf space wale title, dono ko mana karta hai. `safeParse` throw nahi karta, jawab deta hai.

**4. Ek waqt me ek badlaav.** `load`, dekhna, `save` me 60 ms lagte hain. Is beech shuru hua doosra claim purana register padhta hai. Isliye har badlaav pichle wale ke promise ka intezaar karta hai:

```js
const mine = last.then(async () => { /* load, change, save */ });
last = mine.catch(() => {});
```

`catch` zaroori hai: ek fail hua badlaav baad walon ko na roke.

**5. Errors.** Routes ke baad **char** parameters wala function unhe paata hai. Tooti body ka type `entity.parse.failed` hota hai.

## Aam galtiyan

- **Items ko variable me rakhna.** Pehle restart tak sab sahi lagta hai.
- **Intezaar se pehle `claimedBy` dekhna.** Check sahi hai, phir bhi jaldi hai.
- **Bug dhoondhne ke liye `req.body` log karna**, aur use wahin chhod dena.

## Poora solution

[[code-tabs]]
