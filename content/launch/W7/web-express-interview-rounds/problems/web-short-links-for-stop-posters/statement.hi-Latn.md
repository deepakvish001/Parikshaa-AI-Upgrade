Sheher ki bus company apne stops par posters lagati hai, har poster par ek short link. Office jaanna chahta hai ki har link par kitne log gaye. **`links.js` likho.** `server.js`, `store.js` aur `clock.js` diye hue hain aur locked hain: `load()` aur `save(list)` links ko file me rakhte hain, `now()` time ms me deta hai, aur `POST /clock` use aage badhata hai.

**`POST /links`** `{"url": "https://bus.example/fares", "stop": "Dadar TT"}`, header `X-Key: print-shop-2`

- `201`, header `Location: /links/<code>` aur `{"code": "k3x9ab", "url": "https://bus.example/fares", "stop": "Dadar TT", "visits": 0}`. Har baar naya code, 6 chhote letters ya digits.
- `X-Key` ke bina `401`.
- `400` agar `url` poora `http` ya `https` address nahi hai, `stop` nahi hai ya sirf space hai, ya body JSON nahi hai.
- **Limit:** ek key kisi bhi 60 seconds me aisi 5 requests bhej sakti hai. Ek aur aayi to `429` aur `Retry-After`: kitne poore seconds baad agli li jaayegi. Jis request ka jawab `400` tha wo bhi ginti me hai, jiska `429` tha wo nahi. Restart par ye bhool jaana chalega.

**`GET /:code`**: `302`, `url` par, query ke saath, aur ek visit zyada.

**`GET /links/:code`**: upar jaisa link, ab tak ke `visits` ke saath.

- Anjaan code: dono me `404`.
- Har error JSON hai: `{"error": "..."}`, words aapke apne.
- Ek hi pal me bahut log link par ja sakte hain. Har ek ginti me aata hai.
- Jis link ya visit ka jawab ja chuka hai, wo restart ke baad bhi wahin hai.

`express` aur Node ke apne modules use karo. Server `process.env.PORT` par sunta hai.
