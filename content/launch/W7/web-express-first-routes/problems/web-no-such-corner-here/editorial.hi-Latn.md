## Idea

Express aapke routes se ek ke baad ek poochhta hai, file ke upar se. Koi ek jawab de de to request poori ho gayi. Isliye jo function **saare routes ke neeche** hai, use theek wahi requests milti hain jo kisi ko nahi chahiye thi. Anjaane address ki list nahi chahiye: file me jagah hi kaam karti hai.

## Ek-ek kadam

**1. Ghanti.** Kabhi-kabhi status hi poora jawab hota hai:

```js
app.post("/bell", (req, res) => {
  res.sendStatus(202);
});
```

`sendStatus` status set karta hai, uska naam plain text me bhejta hai (yahan `Accepted`) aur jawab khatam karta hai. Akela `res.status(202)` sirf number set karta hai, aur poochhne wala intezaar hi karta rehta.

**2. Aakhri jawab.** Bina address ka `app.use` har method aur har address leta hai:

```js
app.use((req, res) => {
  res.status(404).json({ error: "No such corner", method: req.method, path: req.path });
});
```

**3. `req` kya jaanta hai.** `req.method` aur `req.url` Node ke apne hain. Sirf Node me query aap khud hataate the, `new URL(...)` se. Express `req.path` jodta hai, yaani uske bina wala address. Ek `req.originalUrl` bhi hai: poora address jaisa maanga gaya, query ke saath. Wo log ke liye achha hai.

## Aam galtiyan

- **Naya route sabse neeche.** Kuch hafte baad koi aakhri jawab ke neeche, `app.listen` ke theek upar ek route jodta hai. Us tak koi pahunchta hi nahi, aur route hote hue bhi `404` milta hai.
- **Aakhri jawab ke liye `app.get`.** Tab anjaane `POST` ko phir bhi HTML page milta hai.
- **JSON, par `res.status(404)` nahi.** Words kehte hain "aisa kona nahi", par status `200` kehta hai. Program pehle status dekhte hain: `fetch` me `response.ok` `true` hota.

Kaam par ye function lagbhag har Express app ke ant ke paas milta hai, aksar apni alag file me.

## Poora solution

[[code-tabs]]
