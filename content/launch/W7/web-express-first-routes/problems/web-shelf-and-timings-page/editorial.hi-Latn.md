## Idea

Jawab ke do hisse hote hain jinka mel khana zaroori hai: text, aur **content type** jo batata hai ki text kya hai. `res.json` dono sambhalta hai. Aap use value dete ho, wo text banata hai aur bata deta hai ki ye JSON hai.

## Ek-ek kadam

**1. Value do.** Array aur object dono ek hi tarah chalte hain:

```js
app.get("/shelf", (req, res) => {
  res.json(shelf);
});
```

Sirf Node ke saath ye aap khud likhte the:

```js
res.setHeader("content-type", "application/json; charset=utf-8");
res.end(JSON.stringify(shelf));
```

`res.json` yahi do kaam ek call me karta hai, isliye koi ek bhoola nahi ja sakta.

**2. Khaali list.** `res.json([])` status `200` ke saath `[]` bhejta hai. Sawaal "kaunsi books nayi hain?" samajh liya gaya, aur jawab hai "koi nahi". `404` kehta ki aisa address hi nahi hai. App bhi khaali list par wahi loop chala sakta hai jo bhari list par, use alag case nahi chahiye.

**3. Data ek hi jagah.** Routes `data.js` ko import karke jo wahan hai wahi bhejte hain. Librarian book jode aur server dobara chale, to koi route badalna nahi padta.

## Aam galtiyan

- **`res.send(JSON.stringify(shelf))`.** Browser me sahi dikhta hai. Par `res.send` ko string dikhti hai aur wo `text/html` likhta hai, aur jo program content type par bharosa karta hai wo ise JSON ki tarah nahi padhega.
- **`res.json(JSON.stringify(shelf))`.** Ab text do baar banta hai, aur app ko list ki jagah ek lambi string milti hai.
- **Jo field `undefined` hai.** JSON me aisi value hoti hi nahi, isliye field jawab se gayab ho jaati hai. "Koi nahi" kehna ho to `null` rakho, jaise `closedOn: null`.

Array ya object do to `res.send` bhi JSON banata hai. Phir bhi `res.json` likho: padhne wale ko turant dikhta hai ki kya ja raha hai.

## Poora solution

[[code-tabs]]
