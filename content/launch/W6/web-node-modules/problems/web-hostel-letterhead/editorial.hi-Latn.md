## Idea

Is kahani me do folder hain, aur dono aasani se mil jaate hain. Ek wo folder **jahan program rakha hai**. Doosra **current folder**: jahan khade hokar command type hui thi. `readFileSync("letterhead.txt")` current folder me dekhta hai. Program `office` ke bahar se chala tha, isliye use wahan purana letterhead mila, aur koi error bhi nahi aaya.

Jo file program ki apni hai, use program ki apni jagah se dhoondhna chahiye. Wo jagah Node batata hai: `import.meta.dirname`.

## Ek-ek kadam

**1. Path banao.** Program ka folder lo aur uske baad file ka naam lagao:

```js
const path = join(import.meta.dirname, "letterhead.txt");
```

Jo bana wo disk ki jad se shuru hota hai. Aise path ka matlab hamesha wahi file hai, koi bhi pooche aur kahin se bhi.

**2. Text ki tarah padho**, `"utf8"` ke saath. File ke end me apna line end hota hai; `trim()` use hata deta hai, taaki khaali line kahan aaye ye aap tay karo.

**3. Baaki print karo.** Jo naam list me nahi hai uske liye `people[key]` `undefined` hota hai, aur tab `??` type kiya hua naam le leta hai.

## Aam galtiyan

- **`"./letterhead.txt"`.** `import` me `./` ka matlab hai "is file ke paas". `readFileSync` me iska matlab hai "current folder me". Nishaan wahi, matlab do.
- **`"office/letterhead.txt"`.** Hostel ke folder se ye chalta hai, isliye theek lagta hai. Program kahin aur se shuru karo to kuch nahi milta, ya galat file milti hai.
- **Pata program me hi type kar dena.** Agli baar hostel badalne tak chitthi sahi hai. Phir koi file badalta hai, aur kuch nahi hota.

## Kaam par

Ye bahut purani kahani hai: program haath se theek chalta hai, phir koi timer ya server use doosre folder se shuru karta hai aur use apni hi files nahi milti. Current folder sirf us path ke liye lo jo user ne type kiya; program ki apni files ke liye uski apni jagah lo.

## Poora solution

[[code-tabs]]
