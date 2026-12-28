## Idea

Ek address do tarah ke callers ko sambhaal sakta hai, agar hum do alag headers sunein. `Content-Type` batata hai **kya bheja gaya**: form ya JSON. `Accept` batata hai **wapas kya chahiye**. `POST` pehla dekhta hai, `GET` doosra. Complaint dono ke liye wahi hai; bas bahar jaate waqt uske kapde badalte hain.

## Ek-ek kadam

**1. Form ke baad browser ko aage bhejo.** Agar `POST` khud page de de, to Reload dabane par complaint dobara chali jaayegi. `303 See Other` kehta hai: ho gaya, ab is address ko **GET** karo.

```js
if (req.is("urlencoded")) return res.redirect(303, address);
```

Ab Reload sirf `GET` dohrata hai. Saada `res.redirect(address)` `302` bhejta hai. Browsers use bhi `GET` bana dete hain, par sirf aadat se: pakka vaada `303` hi karta hai.

**2. HTML ya JSON.** `Accept` me ek list hoti hai, `q` numbers ke saath, 0 se 1 tak. Browser `*/*` bhi le leta hai, bas thodi kam khushi se. Ye sab `res.format` hamare liye tolta hai:

```js
res.format({ json: …, html: …, default: … });
```

Caller ko kuch bhi chalega to pehli key jeetti hai, isliye `json` sabse aage hai. Kuch bhi fit na ho to `default` chalta hai; wahan hum `406` bhejte hain. `res.format` `Vary: Accept` bhi laga deta hai, taaki cache dono jawab alag rakhe.

**3. Shabd HTML nahi hain.** Jahan text page me jaata hai, wahan HTML me matlab rakhne wale paanch signs badal diye jaate hain:

```js
const escapeHtml = (text) => text.replace(/[&<>"']/g, (sign) => SAFE[sign]);
```

Ye hum bilkul aakhir me karte hain, sirf page ke liye. Box me wahi rehta hai jo likha gaya, aur app ko wahi milta hai. Kaam par EJS jaisa template engine ye `<%= %>` se kar deta hai.

## Aam galtiyan

- **`accept.includes("text/html")`.** Jo app `application/json, text/html;q=0.5` bhejta hai use JSON zyada pasand hai, par milta hai page.
- **Rakhne se pehle hi words badal dena.** Page sahi dikhta hai, par app phone par `didn&#39;t` dikhata hai.
- **`&` ko sabse aakhir me badalna.** `<` pehle `&lt;` banta hai, phir `&amp;lt;`: padhne wale ko `<` ki jagah `&lt;` dikhta hai.
- **`bus` ko bhool jaana.** Wo bhi usi anjaan insaan se aata hai jisse `text`.

## Poora solution

[[code-tabs]]
