## Idea

Kuch failures khud hi chale jaate hain: busy printer, slow network. Unke liye thoda ruk kar phir try karna theek hai. Kuch nahi jaate: paper na ho to dasvi ring bhi pehli jaisi fail hogi. Isliye har failure ke baad `tryAgain` ke saamne ek hi sawaal hai: **phir se, ya bas?**

`await` ke saath fail hua promise ek throw hua error ban jaata hai. Isliye tum wahi seedhe tools le sakte ho jo jaante ho: loop, `try` aur `catch`.

## Ek-ek kadam

**1. Try karo, aur result ka intezaar `try` ke andar karo.**

```js
return await job();
```

Chal gaya to `return` loop aur function dono khatam kar deta hai.

**2. Faisla `catch` me karo.** Kya ye busy ke alawa kuch hai, ya ye teesri try thi? Tab `throw error` wahi error caller ko bhej deta hai. Ye line pause se pehle aati hai, isliye koi bekaar me nahi rukta.

**3. Ruko, phir ek aur chakkar.** Pause loop ke end me hai, isliye program wahan tabhi pahunchta hai jab ek aur try hone wali ho.

## Aam galtiyan

- **Bina `await` ke `return job()`.** Bahar se dono aksar ek jaise dikhte hain, par `try` ke andar nahi. Bina `await` ke function promise pakda kar nikal jaata hai; failure baad me aata hai, jab tumhara `catch` wahan nahi hota. Printer ko sirf ek ring jaati hai.
- **Doosra `setTimeout`.** Browser wala ek function leta hai aur timer deta hai, promise nahi. `await` ke paas rukne ko kuch nahi hota aur wo turant aage badh jaata hai. `node:timers/promises` wala promise deta hai, isliye program us par rukta hai.
- **Aakhri error kho dena.** Loop bas khatam ho jaye to function `undefined` return karta hai. Caller samajhta hai ki page print ho gaya: `undefined sheets`.
- **Aakhri try ke baad pause.** Uske baad kuch nahi hona. Desk par khade insaan ko bas buri khabar der se milti hai.

## Kaam par

Jo programs doosri services se baat karte hain wo ye roz karte hain, aksar aise pause ke saath jo har baar badhta hai (50, 100, 200 ms), taaki thaki hui service sambhal sake. Ise lagane se pehle socho ki kya wo kaam do baar ho sakta hai. Busy printer se dobara poochne me nuksaan nahi; bill dobara bharne me hai.

## Poora solution

[[code-tabs]]
