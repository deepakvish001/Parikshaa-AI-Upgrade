## Idea

Shikayat batati hai ki insaan ne kya dekha, ye nahi ki galti kahan hai. Isliye pehle har shikayat ko ek-do request se khud karke dekho, phir usi request ke saath code me line by line chalo. Yahan chaaron galtiyan ek-ek line ki hain jo seedhi-saadi lagti hain, aur sirf roz wala case try karo to koi nahi dikhti.

## Ek-ek kadam

**1. Workshop.** `GET /buses/workshop` ka jawab `404` hai, jabki uska route bana hua hai. Express apne handlers upar se neeche dekhta hai, aur `app.use("/buses", buses)` upar hai. Uske andar `/:no` me `workshop` bhi baith jaata hai: wo is naam ki bus dhoondhta hai aur jawab de deta hai. Fixed address pehle aana chahiye:

```js
app.get("/buses/workshop", showWorkshop);
app.use("/buses", buses);
```

**2. Farida ki duty.** `res.status(409).json(...)` jawab bhejta hai, function ko khatam nahi karta. Code aage chala, duty save ki, aur doosre jawab par fail hua, jo kisi ne nahi dekha. Log me likha tha: `Cannot set headers after they are sent to the client`. Ek `return` se baat khatam.

**3. Vinod ki reading.** `store.saveReading(...)` promise deta hai, aur kisi ne uska intezaar nahi kiya. Isliye saving chal hi rahi thi aur jawab nikal gaya. Phir promise reject hua to use pakadne wala koi nahi tha, aur aise me Node poora process band kar deta hai. `await` ke saath error phir se usi request ka ho jaata hai, aur Express 5 use error function ko de deta hai:

```js
res.json(await store.saveReading(bus.no, km));
```

**4. Manager ki list.** `Object.assign(everything, req.query)` seedha `everything` **ke andar** likhta hai, aur wo object ek hi baar banta hai, server start hote waqt. `?shift=evening` wali ek request ke baad wahi filter sab par lag jaata hai. Har request ke liye naya object banao:

```js
const wanted = { ...everything, ...req.query };
```

## Aam galtiyan

- **Doosre jawab ko chhupana**, `if (res.headersSent) return` likhkar. Log shaant ho jaata hai, par mana ki hui duty phir bhi save hoti hai.
- **`process.on("unhandledRejection")`** lagana taaki server chalta rahe. Vinod ko ab bhi yahi dikhta hai ki galat reading save ho gayi.
- **Sirf shift ko reset karna.** Bus wala filter agle insaan par laga rehta hai.
- **Bus na mile to har baar `next()`.** Workshop ki screen chal jaati hai, par `GET /buses/9999` ab `No such address` kehta hai.

Kaam par teesri galti ko linter Somvaar se pehle hi pakad leta hai: typescript-eslint ka rule `no-floating-promises`.

## Poora solution

[[code-tabs]]
