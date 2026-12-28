Kochi ki fare API `fare` rupees me bhejti hai. Naya naam `farePaise` hai, paise me. Saari apps ek hi din me nahi badal sakti, isliye kaam do step me hoga. **Dono `server.js` me likho.** Environment me `STEP` `1` ya `2` hota hai; na ho to `1`. Fares `fares.js` rakhta hai, use aap badal nahi sakte.

**Step 1: dono naam**

- `GET /fares/12A` ka jawab: `{"route": "12A", "fare": 15, "farePaise": 1500}`.
- `PUT /fares/12A` `fare`, `farePaise` ya dono leta hai, aur `GET` jaisa hi jawab `200` ke saath deta hai. `fare` `19.99` ho sakta hai, aur `0` bhi ek fare hai.
- Dono aaye par rakam alag hai: `400`, aur kuch save nahi hota. Koi bhi nahi aaya: `400`.
- Jis `PUT` **me `fare` ho** uske har jawab me teen header hote hain, kisi aur jawab me nahi:
  - `Deprecation`, `fare` kab se purana hai: 1 January 2027, 00:00 UTC, 1970 se gine hue seconds me, aise likha hua: `@1700000000`
  - `Sunset`, kab khatam hoga: 1 July 2027, 00:00 UTC, aise likha hua: `Tue, 14 Nov 2023 22:13:20 GMT`
  - `Link`: `</help/fare-paise>; rel="deprecation"`
- `GET /old-callers` ka jawab `{"apps": ["conductor-app"]}`: kis-kis ne `fare` bheja, har naam ek baar, header `X-App` se; na ho to `unknown`.

**Step 2: purana naam gaya**

- Jawab me `fare` nahi hota: `{"route": "12A", "farePaise": 1500}`.
- Jis `PUT` me `fare` ho use `400` milta hai.

`400` me `{"error": "..."}` hota hai, words aapke apne. Server `process.env.PORT` par sunta hai. Aap `express` use kar sakte hain.
