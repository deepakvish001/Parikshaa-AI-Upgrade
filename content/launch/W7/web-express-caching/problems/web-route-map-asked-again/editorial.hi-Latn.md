## Idea

Jis screen ke paas map hai use map dobara nahi chahiye. Use bas itna sunna hai: "wahi hai". Iske liye server ko pata hona chahiye ki caller ke paas kya hai (ek tag ya ek date) aur khud ke paas kya hai, aur ye **kaam kiye bina** pata chalna chahiye. `stamp` wahi sasti jaankari hai.

## Ek-ek kadam

**1. Pehle kind chuno.** `req.accepts(["json", "svg"])` wo kind deta hai jo caller ko sabse zyada pasand hai, `*/*` par `"json"`, aur dono na chalein to `false`. Jawab ek request header par depend karta hai, isliye `res.vary("Accept")` har cache ko kehta hai ki dono alag rakhe.

**2. Tag** bilkul unhi bytes ka naam hai: route, version aur kind.

```js
ETag: `"${route}-${now.version}-${kind}"`
```

Date se ye nahi hota: header ki date poore seconds me hoti hai, aur do badlaav ek hi second me ho sakte hain.

**3. Compare karo.** Dono headers set hone ke baad `req.fresh` unhe aayi hui cheez se compare karta hai. Use list, `W/`, aur ye bhi pata hai ki tag date se pehle aata hai.

```js
if (req.fresh) return res.status(304).end();
```

**4. Ab jaakar draw karo.** `draw` wali line `304` ke baad hai.

`Cache-Control: no-cache` yahan sahi baithta hai: screen apni copy rakhti hai, par har use se pehle poochhti hai.

## Aam galtiyan

- **Express par chhod dena.** `res.send` khud `ETag` banata hai aur `304` bhi de deta hai, par tag poori bani body se banata hai. Bhejna bachta hai, draw karna nahi. Body ka hash lekar khud tag banao to bhi yahi dikkat hai.
- **Dono kinds ka ek tag.** Jis program ke paas JSON hai wo picture maangta hai aur sunta hai "kuch nahi badla".
- **`sent === tag`.** Pehle test me sahi, list par galat. `res.send` us jawab ko phir bhi `304` bana deta hai, par draw hone ke baad. Beech ke kuch servers jawab compress karte waqt tag ko `W/"..."` bhi bana dete hain.
- **Tag ya date.** Purana tag kehta hai ki copy purani hai. Date sanyog se baith jaaye to bhi tag ki baat hi maani jaaye.
- **Milliseconds.** `changedAt` me hain, header me nahi. Poore seconds compare karo, warna date kabhi match nahi hogi.

Kaam ki jagah `express.static` files ke liye ye sab khud karta hai, unke size aur badalne ke time se.

## Poora solution

[[code-tabs]]
