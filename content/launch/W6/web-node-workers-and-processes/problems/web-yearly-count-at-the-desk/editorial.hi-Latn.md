## Idea

Node aapki JavaScript **ek hi thread** par chalata hai. Jab tak `countVisits` 20,000 stamps ko aapas me milata hai, wo thread aur kuch nahi karta: na request, na timer, na ghanti. `async` se fark nahi padta. Wo result ka promise bana deta hai, par ginti usi thread par chalti hai. **Worker** doosra thread hai, jiski apni file, apne variables aur apna event loop hai. Bhaari ginti wahan jaati hai, aur main thread bas ek message ka intezaar karta hai, jisme kuch kharch nahi hota.

## Ek-ek kadam

**1. Worker ki file.** Jo mila use padhti hai, ginti hai, aur result bhejti hai:

```js
parentPort.postMessage(countVisits(workerData));
```

`register.js` ko wo khud import karti hai. Function bheja nahi ja sakta: `workerData` aur messages ki **copy** banti hai, aur copy sirf data ki ho sakti hai.

**2. Worker ke aas-paas promise.** `yearlyCount` call karne wala use `await` karna chahta hai. Worker events me baat karta hai, isliye `new Promise` dono ko jodta hai:

```js
worker.on("message", resolve);
worker.on("error", reject);
```

**3. Error.** `countVisits` throw kare to worker khatam hota hai, aur uska `Worker` object event `"error"` deta hai. Jis `"error"` event ko koi na sune, wo poore server ko khatam kar deta hai.

**4. Ek call ka ek worker.** Do log ek saath poochte hain, do workers ginte hain, aur har jawab apne worker se aata hai. Sabke liye ek hi worker ho to agla message kisi aur ki ginti ho sakta hai.

## Aam galtiyan

- **Ginti ke aas-paas `setImmediate` ya `setTimeout`.** Wo baad me shuru hoti hai, aur utni hi der rokti hai.
- **`URL` ke bina `"./count-worker.js"`.** Wo us folder me dhoondha jaata hai jahan se Node start hua, aapki file ke paas nahi.
- **Har kaam ke liye worker.** Use start karne me 30 ms ke aas-paas aur kuch megabyte lagte hain. File padhne ya database se poochne ke liye wo kabhi nahi chahiye: wo intezaar aapke thread par nahi hota.

Sainkdon log poochein to sainkdon workers bhi start nahi karoge. Kuch workers jo kaam baant lete hain, isi chapter me aage aate hain.

## Poora solution

[[code-tabs]]
