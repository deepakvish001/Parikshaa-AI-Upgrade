## Idea

Function se bahar nikalne ke do raaste hain. `return` se wo jawab deta hai; `throw` se kehta hai "main jawab nahi de sakta, aur wajah ye hai". Tab caller ki agli lines chhoot jaati hain aur uska `catch` kaam sambhalta hai. Isliye galat level galti se kabhi note nahi ho sakta.

Jo throw karo wo hamesha **`Error`** ho, khaali text kabhi nahi. JavaScript `throw "empty slip"` karne deta hai, par duniya ka har `catch` `error.message` padhta hai, aur text ke paas `message` hota hi nahi: log me `undefined` aata hai. `Error` apne `stack` me wo line bhi yaad rakhta hai jahan wo bana tha, aur kaam par sabse pehle wahi dhoondhi jaati hai.

## Ek-ek kadam

**1. Pehle galat parchiyan.** Ek-ek kism dekho aur turant nikal jao:

```js
if (slip === "") throw new Error("empty slip");
```

`else` ki zaroorat nahi, kyunki `throw` ke baad kuch nahi chalta.

**2. Likhne ka tareeka.** Pattern `/^\d+(\.\d+)? m$/` kehta hai: digits, shayad point ke saath digits, ek space, `m`, aur kuch nahi. `^` aur `$` dono sire pakadte hain.

**3. Limit.** Ab text pakka ek number hai. Use padho, 450 se compare karo, aur return karo.

## Aam galtiyan

- **`null` ya `NaN` return karna.** Caller ko yaad rakhkar jaanchna padta hai. Jo bhool gaya wo `null m` note kar deta hai.
- **`if (!level)`.** `0` false gina jaata hai, isliye khaali kiya gaya dam galat parchi lagta hai.
- **Sirf `parseFloat`.** Wo jahan tak padh sake padhta hai: `412,6 m` 412 ban jaata hai, aur `398 ft` 398.

## Poora solution

[[code-tabs]]
