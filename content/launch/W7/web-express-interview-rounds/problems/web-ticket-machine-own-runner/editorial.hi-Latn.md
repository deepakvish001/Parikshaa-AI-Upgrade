## Idea

Runner bas **ek list aur usme ek jagah** hai. `use`, `get` aur `post` sirf list me jodte hain. Request aane par hum agla step dhoondhte hain jo fit ho, use call karte hain, aur use ek `next` dete hain jo wahin se aage chalta hai. Error ek aur cheez hai jo hum saath le chalte hain: wo ho to sirf error wale functions fit hote hain.

Design ka sawaal ye hai ki `next` kya yaad rakhta hai. Agar ek request ke saare functions ek hi counter baantte hain, to doosra call us counter ko aage badha deta hai aur baaki sab phir chal padta hai. Isliye har function ko **apna `next`** milta hai, jo apni jagah jaanta hai aur ek hi baar kaam karta hai.

## Ek-ek kadam

**1. Ek list, ek tarah ka step.** Path, method aur function ek hi list me hain, usi order me jisme aaye. Do list, ek `use` ki aur ek routes ki, ye order kho deti hain.

**2. Fit hota hai ya nahi?** Path wo hai jo `?` se pehle hai. `/tickets` ke neeche ka matlab: barabar, ya `/tickets/` se shuru. Yahi slash `/tickets2` ko bahar rakhta hai. Error wala function `fn.length === 4` se pehchaana jaata hai.

**3. Ek function ka `next`.**

```js
let passedOn = false;
const next = (problem) => {
  if (passedOn) throw new Error("next() was called twice by one function");
  passedOn = true;
  req.url = whole;
  runFrom(at + 1, problem);
};
```

**4. Path.** Kaatne se pehle poora `req.url` rakh lo, aur `next` me use wapas daalo, sahi raaste par bhi aur error ke saath bhi. Jo function jawab de deta hai wo `next` call nahi karta, aur tab kisi ko uski zaroorat nahi.

**5. Teen error, ek jagah.** `try` ke andar `await` ho to throw aur reject hua promise ek hi `catch` me aate hain. Wahan se error `next(problem)` me jaata hai. Function pehle hi aage badh chuka ho, ya jawab poora ho chuka ho, to error ko sirf log me likh sakte hain.

**6. Runner ke andar runner.** Andar wala bas ek function hai, `(req, res, next)` ke saath. Apni list ke ant me wo wahi `next` call karta hai jo use mila tha. Sirf sabse bahar wale ko koi nahi mila, aur wahi `404` ya `500` deta hai.

Express bhi aise hi kaam karta hai. Wahan bhi char parameters se error wala function pehchaana jaata hai, aur version 5 se reject hua promise khud us tak pahunchta hai.

## Aam galtiyan

- **Sabke liye ek counter.** Doosra call agle ke bhi agle function ko chala deta hai, jabki agla abhi kaam me laga hai.
- **`await` ke bina `try`.** Throw to pakda jaata hai, par promise baad me reject hota hai, jab `try` kab ka khatam ho chuka. Tab Node poora server band kar deta hai.
- **Path kaata, par wapas nahi daala.** Sab theek lagta hai jab tak andar wale runner ko kuch na mile: tab baad wale functions `/tickets/9` ki jagah `/9` dekhte hain.
- **Sirf `startsWith("/tickets")`.** `/tickets2` bhi andar chala jaata hai.

## Poora solution

[[code-tabs]]
