## Idea

`source.pipe(file)` **data** le jaata hai. Failure nahi le jaata. Camera ki line tootti hai to source apne `error` event se batata hai. Us event ko koi na sune to program khatam. Koi sune, to bhi file ko kuch pata nahi: wo khuli rehti hai aur agle tukde ka intezaar karti hai jo kabhi nahi aata, isliye `finish` bhi kabhi nahi aata.

`pipeline` wahi streams jodta hai aur unka dhyan bhi rakhta hai. Koi bhi ek fail ho, wo **sabko** band karta hai aur tumhe wahi error deta hai.

## Ek-ek kadam

**1. Upar nahi, bagal me likho.** Tasveer `<name>.part` me jaati hai. Jab tak wo poori nahi, asli naam kisi ke paas nahi hota.

**2. Streams jodo.**

```js
await pipeline(source, createWriteStream(part));
```

`node:stream/promises` ke saath ye ek promise hai. Aakhri byte likhe jaane par fulfil hota hai.

**3. Naam do.** Ek hi disk ke andar `rename` ek hi step hai. Folder me jo bhi dekhe, use purani tasveer dikhti hai ya nayi, aadhi kabhi nahi.

**4. Safai karo aur error aage do.** `catch` me `.part` ko `force: true` ke saath hatao, kyunki ho sakta hai wo bani hi na ho. Phir `throw error`: caller ko pata chalna chahiye, aur use asli wajah milni chahiye, naya text nahi.

## Aam galtiyan

- **`pipe` karke `finish` ka intezaar.** Har achhe din ye chal jaata hai.
- **`pipeline` bina `catch` ke.** Wo streams band karta hai, files delete nahi karta.
- **`name` ko bhi delete karna.** Wo kal ki achhi tasveer ho sakti hai.
- **`pipeline` se pehle file kholna.** Wo fail ho jaaye to camera ki stream koi band nahi karta. `pipeline` ke andar file ke error ka bhi dhyan rakha jaata hai.

## Poora solution

[[code-tabs]]
