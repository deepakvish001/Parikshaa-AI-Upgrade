District office members ka poora register maang raha hai, aur register har saal badhta hai. Aaj `sendMembers` pehle saari rows jama karta hai, tab jawab deta hai. **`members.js` me `sendMembers(res)` dobara likho** taaki rows padhte-padhte hi bahar jaati rahein.

Read-only `server.js` `process.env.PORT` par sunta hai aur `GET /members` ke liye aapka function bulata hai.

**`GET /members` ka jawab**

- Status `200`, content-type `application/json`.
- Ek JSON list, har row ek baar, register ke kram me. Saare tukde milkar sahi JSON hone chahiye:

```json
[
  {"card": "R-1", "name": "Meera Joshi", "address": "House 1, …", "note": "Reads …"},
  {"card": "R-2", "name": "Imran Qureshi", "address": "House 2, …", "note": "Reads …"}
]
```

- Rows ke beech ke space aur line break aapki marzi. Jis register me koi row nahi, uska jawab `[]` hai.
- Har poochne wale ko poori list milti hai, doosre ko bhi, aur ek saath aaye do logon ko bhi.

**Aap kya use karoge**

- `register.js` (read-only) ka `readRows()` rows ek-ek karke deta hai: `for await (const row of readRows())`.
- Register jitni tezi se rows deta hai, poochne wale tak ki line unhe usse dheere leti hai.

**Niyam:** kisi bhi pal **1000** se zyada rows aisi na hon jo register se padh li gayi hain par line par abhi gayi nahi. Register me 3000 hain, kuch checks me kam. Download ke baad `GET /stats` batata hai ki sabse zyada kitni thi. Aaj wo `{"rows": 3000, "mostWaiting": 3000}` kehta hai.
