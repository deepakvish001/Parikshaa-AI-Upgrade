## Idea

Program ki ek zindagi hoti hai: janm, kaam, ant. Laptop par sirf beech ka hissa gina jaata hai. Asli logon ke saamne baaki do bhi utna hi aapka kaam hain, isliye file isi order me likho. Interview me pehle ye order bol kar batao. Isse dikhta hai ki aapke paas plan hai, aur time khatam ho jaaye to kya baaki hai.

## Ek-ek kadam

**1. Pehle settings.** `openStore` `readSettings` ke baad aata hai. Saari galat settings ke naam jama karo aur ek hi baar ruko, kuch bhi khulne se pehle.

**2. Turant suno.** `store.connect()` par `await` nahi hai. Process apne pehle pal se maujood hai, aur `/ready` har baar naye sire se `store.ping()` poochta hai.

**3. Log ek hi function likhta hai.** Har line `log(level, message, fields)` se jaati hai. `req.path` me `?` hota hi nahi, isliye phone number wahan tak pahunchta nahi.

**4. Bahar ka ek hi raasta.** `SIGTERM` aur haadse, dono ko wahi kadam chahiye, isliye ek `stop()` banao:

```js
await new Promise((resolve) => server.close(resolve));
await store.close();
process.exit();
```

Bina number ka `process.exit()` `process.exitCode` leta hai. Wo 0 hai, jab tak koi use 1 na kare. Limit ka timer in lines se pehle shuru hota hai, isliye store bhi uske andar hai. Ek flag function ko ek hi baar shuru hone deta hai.

**5. Error jo kisi ne nahi pakda.** Radio ek timer me fail hota hai. Tab tak route laut chuka hai, uska `try` khatam. Khabar sirf process ko milti hai:

```js
process.on("uncaughtException", (error) => {
  log("fatal", "uncaught", { error: error.message });
  process.exitCode = 1;
  stop();
});
```

Jo promise fail ho aur uska intezaar koi na kar raha ho, wo bhi yahin aata hai, jab tak aap `unhandledRejection` alag se na sunein.

## Aage chalte kyun na rahein?

Kyunki aapko pata nahi ki kya toota hai. Kuch beech me ruka hai, shayad koi record aadha badla hua. Aisa server kai din galat jawab de sakta hai. Nayi shuruaat imaandaar hai, aur server par nazar rakhne wala exit code 1 dekh kar use phir chala deta hai.

## Aam galtiyan

- **Log ke turant baad `process.exit(1)`.** Ye un customers ko kaat deta hai jinki koi galti nahi.
- **Error sunna aur kuch na karna.** Aap na sunte to Node kam se kam program khatam to kar deta.
- **Settings ke liye `parseInt`.** Wo `500ms` ko 500 padh leta hai aur kuch nahi kehta.

Interviewer pooch sakta hai ki aage kya: har line me request id, aur ant shuru hote hi `/ready` ka na kehna.

## Poora solution

[[code-tabs]]
