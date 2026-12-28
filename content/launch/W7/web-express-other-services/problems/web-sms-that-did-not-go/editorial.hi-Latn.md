## Idea

Dobara koshish ek dawa hai: kuch bimariyon me sahi, kuch me nuksaan. Teen sawaal isse tay karte hain.

1. **Kya agli koshish behtar ho sakti hai?** Busy company (`429`, `503`) ya tooti line: haan. Galat number (`400`) galat hi rahega.
2. **Kya ise do baar karna surakshit hai?** Line tootne par hame pata nahi ki SMS gaya ya nahi. `GET` to seedha dobara poocha ja sakta hai. `POST` nahi, jab tak saamne wala ye na dekh sake ki ye wahi hai. Yahi key ka kaam hai.
3. **Kab rukna hai, aur kitna intezaar?** Sab ek saath darwaza khatkhatayein to busy service aur bigadti hai. Isliye pause badhte hain, aur ek koshish aakhri hoti hai.

## Ek-ek kadam

**1. Har reminder ki ek key**, loop se pehle bani hui:

```js
const key = randomUUID();
```

Loop ke andar har koshish ek naya reminder lagegi.

**2. Teen ka loop.** `201` use khatam karta hai, aur har wo status bhi jis par dobara koshish ka fayda nahi. Jo bachta hai wahi pause tak jaata hai.

**3. Tooti line `fetch` ka error hai**, status nahi. Use sirf call ke aas paas pakdo, aur aisi busy company maano jisne `Retry-After` nahi diya.

**4. Pause.** Pehle company ki apni baat, par ek had ke saath, warna ek header hamare caller ko ghante bhar rok sakta hai:

```js
const ms = asked ? Math.min(Number(asked) * 1000, 5000) : 200 * tries;
```

`Retry-After` **seconds** me hota hai, `pause` milliseconds me.

## Aam galtiyan

- **Status dekhe bina dobara koshish.** Teen baar wahi galat number, aur caller ko jawab der se.
- **Har koshish par nayi key.** Busy company wale saare test pass. Phir SMS nikalne ke baad line tootti hai, aur pass wale ko do SMS milte hain.
- **Number ya text ko key bana dena.** Tab agle mahine ka reminder kabhi nahi jaata.
- **Aakhri koshish ke baad pause.** Caller bekaar me intezaar karta hai.

Kaam par har pause me thoda sa random waqt joda jaata hai, taaki hazaar callers ek hi second me wapas na aayein.

## Poora solution

[[code-tabs]]
