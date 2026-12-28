## Idea

Aakhri handler tak errors kai jagah se aate hain, aur har jagah ki apni aadat hai. Handler ek **translator** hai: andar kai bhashayein aati hain, bahar ek jaati hai. Mushkil sawaal ye nahi ki "class kaunsi hai?", balki ye ki "**galti kiski hai?**". Caller apni galti theek kar sakta hai. Hamari galti bahar ka koi theek nahi kar sakta.

## Ek-ek kadam

**1. Dekho kya aata hai.** Express 5 me pehchaan ye hai:

| Galti | Kaise pata chalega |
|---|---|
| toota JSON | `type` hai `entity.parse.failed`, `status` 400 |
| body bahut badi | `type` hai `entity.too.large`, `status` 413 |
| toota `%` | `URIError`, `status` 400 |
| zod | `ZodError` jisme `issues` hain, aur apna koi `status` nahi |

**2. Pehle hamare apne.** `DeskError` caller ke liye hi likha gaya tha. Uska status, code aur message waise ke waise jaate hain.

**3. Phir galti kiski.** Ek hi test baaki sab ko chhaant deta hai:

```js
if (!(status >= 400 && status <= 499)) return null;
```

`null` ka matlab 500. Jis row me age `"fourteen"` hai wo `ZodError` deti hai, aur aadha kata saved text `SyntaxError` deta hai. Galat form aur galat body bhi yahi do class dete hain. Farak sirf `status` batata hai, kyunki `readInput` aur khud Express use caller ki galtiyon par lagate hain. Printer ka `3` bhi yahin ruk jaata hai.

**4. Ab class.** Is line ke neeche har error caller ka hai, isliye class aur `type` sirf code chunte hain.

**5. Saari fields.** `err.issues` ek list hai. Har issue me `path` aur `message` hota hai, aur `Object.fromEntries` unka ek object bana deta hai. Ek field do niyam tode to baad wala text rehta hai, yaani text phir bhi ek hi.

**6. Jo hamara hai use log karo.** Caller `Something went wrong` padhta hai. Asli error `console.error` me jaata hai, warna row 702 ka kisi ko kabhi pata nahi chalega.

## Aam galtiyan

- **`err instanceof ZodError` matlab 400.** Phir app school se form theek karne ko kehti hai, jabki tooti hui hamari disk hai.
- **`res.status(err.status ?? 500)`.** `status` naam koi bhi library use kar sakti hai. Express 5 me `res.status(3)` throw karta hai, aur caller ko phir wahi HTML page milta hai.
- **Teen parameters.** Express unhe ginta hai. `next` ke bina ye function ek aam middleware hai aur error kabhi nahi dekhta.
- **`err.message` ko compare karna.** Words agle version me badal jaate hain. Compare karne ke liye `type`, `code` aur class bane hain.

Kaam par aksar iske liye ek standard shape hoti hai, "problem details" (RFC 9457), jiska type `application/problem+json` hai.

## Poora solution

[[code-tabs]]
