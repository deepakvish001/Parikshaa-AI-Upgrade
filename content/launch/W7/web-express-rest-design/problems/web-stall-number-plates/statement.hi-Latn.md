Sports meet me khaane ke har stall par ek number plate hai, jaise `T-07`, jo gate par khada volunteer chunta hai. Pehli API do baar bigdi: kharab line par dobara bheja gaya stall list me do baar aa gaya, aur ek program ne bas har link khola to list khaali ho gayi. **`server.js` dobara likho**, sirf in chaar addresses ke saath. Pehle ke stall `stalls.js` me hain (read-only). Server `process.env.PORT` par sunta hai.

| Request | Jawab |
|---|---|
| `GET /stalls` | `200`, list, kisi bhi kram me |
| `GET /stalls/:plate` | `200`, wo stall |
| `PUT /stalls/:plate` | stall jaisa ab hai: ye plate pehle nahi thi to `201`, thi to `200` |
| `DELETE /stalls/:plate` | `204`, body nahi |

- Stall me bas yahi fields hain: `plate`, `owner`, `food`, `phone`, `tables`.
- `PUT` **poora** stall bhejta hai, `owner` aur `food` hamesha. `phone` na aaye to `null`, `tables` na aaye to `0`, pehle wahan kuch bhi raha ho.
- Address wali plate hi maani jaati hai, body wali `plate` kabhi nahi.
- Wahi `PUT` dobara aaye to aur kuch nahi badalta. `GET` kabhi kuch nahi badalta.
- Jo plate nahi hai (ya ab nahi rahi), uska `GET` ya `DELETE`: `404` aur `{"error": "..."}`, words aapke apne.
- `POST /stalls` aur `GET /stalls/:plate/remove` band: `404`.

**Example.** `PUT /stalls/T-31`, body `{"owner": "Nasreen Bano", "food": "poha", "tables": 3}`: jawab `201` aur

```json
{"plate": "T-31", "owner": "Nasreen Bano", "food": "poha", "phone": null, "tables": 3}
```
