Sports meet me khaane ke har stall par ek number plate lagi hai, jaise `T-07`. Gate par khada volunteer plate khud chunta hai aur stall ki jaankari bhejta hai. API ka pehla version do baar bigda: kharab line par ek stall do baar bheja gaya aur list me do baar aa gaya, aur ek program ne bas har link khola to poori list khaali ho gayi. **`server.js` dobara likho**, taaki usme yahi chaar address hon, aur koi nahi. Pehle se lage stall `stalls.js` me hain, use aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

| Request | Jawab |
|---|---|
| `GET /stalls` | `200`, list, kisi bhi kram me |
| `GET /stalls/:plate` | `200`, wo stall |
| `PUT /stalls/:plate` | stall jaisa ab hai: ye plate pehle nahi thi to `201`, thi to `200` |
| `DELETE /stalls/:plate` | `204`, body nahi |

- Stall me bas yahi fields hain: `plate`, `owner`, `food`, `phone`, `tables`.
- `PUT` jo bhejta hai wo **poora** stall hai. `owner` aur `food` hamesha aate hain. `phone` na aaye to `null`, `tables` na aaye to `0`, pehle wahan kuch bhi raha ho.
- Plate wahi hai jo address me hai. Body me likhi `plate` nahi ginti.
- Wahi `PUT` dobara aaye to aur kuch nahi badalta.
- Koi `GET` kuch nahi badalta.
- Jo plate hai hi nahi, ya ab nahi rahi, uska `GET` ya `DELETE`: `404` aur `{"error": "..."}`, words aapke apne.
- `POST /stalls` aur `GET /stalls/:plate/remove` band: `404`.

**Example.** `PUT /stalls/T-31`, body `{"owner": "Nasreen Bano", "food": "poha", "tables": 3}`: jawab `201` aur

```json
{"plate": "T-31", "owner": "Nasreen Bano", "food": "poha", "phone": null, "tables": 3}
```
