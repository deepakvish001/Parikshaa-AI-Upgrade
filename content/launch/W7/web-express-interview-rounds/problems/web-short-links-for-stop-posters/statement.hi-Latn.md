Sheher ki bus company apne stops par posters lagati hai, har ek par ek short link, aur jaanna chahti hai ki har link par kitne log gaye. **`links.js` likho.** Baaki files locked hain: `store.js` ke `load()` aur `save(list)` links ko file me rakhte hain, `clock.js` ka `now()` time ms me deta hai, aur `POST /clock` use aage badhata hai.

**`POST /links`** `{"url": "https://bus.example/fares", "stop": "Dadar TT"}`, header `X-Key: print-shop-2`

- `201`, header `Location: /links/<code>` aur neeche wala link. Har baar naya code, 6 chhote letters ya digits.
- `X-Key` ke bina `401`.
- `400` agar `url` poora `http` ya `https` address nahi hai, `stop` nahi hai ya sirf space hai, ya body JSON nahi hai.
- **Limit:** ek key kisi bhi 60 seconds me aisi 5 requests bhej sakti hai. Ek aur par `429` aur `Retry-After`: agli kitne poore seconds baad li jaayegi. `400` bhi ginti me hai, `429` nahi. Restart par ye bhoolna chalega.

```json
{"code": "k3x9ab", "url": "https://bus.example/fares", "stop": "Dadar TT", "visits": 0}
```

**`GET /:code`**: `302`, `url` par, query ke saath, aur ek visit zyada.

**`GET /links/:code`**: wo link, ab tak ke `visits` ke saath.

- Anjaan code: dono me `404`.
- Har error `{"error": "..."}` hai, words aapke apne.
- Ek hi pal me kai log link par ja sakte hain. Har ek ginti me aata hai.
- Jis link ya visit ka jawab ja chuka hai, wo restart ke baad bhi hai.

`express` aur Node ke apne modules use karo. Server `process.env.PORT` par sunta hai.
