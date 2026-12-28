## Idea

Server ek hi program hai jo requests ke beech chalta rehta hai. Isliye routes ke **bahar** bana variable ek request se agli tak zinda rehta hai. Aur ek address ke kai routes ho sakte hain: **method** batata hai ki koi dekhna chahta hai ya kuch badalna.

## Ek-ek kadam

**1. Number kahan rehta hai.** Routes ke upar, ek baar:

```js
let visitors = 0;
```

Ye line server ke shuru hone par chalti hai, phir nahi. Isiliye har restart `0` se shuru hota hai.

**2. Dekhna.** `GET` number padhta hai aur use chhedta nahi. Browser, preview aur search engine jab chahein `GET` bhejte hain, aur koi nahi sochta ki usse kuch badlega.

**3. Ginna.** "Ye karo" ke liye method `POST` hai:

```js
app.post("/visitors", (req, res) => {
  visitors += 1;
  res.status(201).json({ count: visitors });
});
```

Sirf Node me dono ek hi function me hote, `req.method` par `if` ke saath. Yahan har method ka apna route hai.

**4. Status.** `res.status(201)` bas number note karta hai, bhejta kuch nahi. Wo `res` hi lautata hai, isliye usi line me `.json(...)` aa sakta hai. Iske bina Express `200` deta hai.

## Aam galtiyan

- **Route ke andar `let visitors = 0`.** Tab wo har request ke liye naya banta hai, aur har visitor number 1 hota hai.
- **`GET` me ginna.** Librarian page paanch baar kholti hai aur paanch visitor badh jaate hain.
- **Sirf `res.status(201);`** aur uske baad kuch nahi. Koi jawab nahi jaata, aur poochhne wala intezaar karta rehta hai.

## Jab memory kaafi nahi

Yahan sahi hai ki subah number gayab ho jaaye. Logon ne jo books li hain unke liye ye musibat hoti: crash ya program ka naya version bhi memory khaali kar deta hai. Aisa data file ya database me rehta hai.

## Poora solution

[[code-tabs]]
