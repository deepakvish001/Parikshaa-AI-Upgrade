Jo customer bahar ja raha hai wo ek din ke liye tiffin rok sakta hai. Plan badal jaate hain, par roka hua din abhi koi wapas nahi le sakta. Aur `POST /pauses` id ko list ki length se banata hai: ek pause hatte hi do pauses ka id ek jaisa ho sakta hai.

**`server.js` me `DELETE /pauses/:id` likho, aur `POST /pauses` ka id theek karo.** `pauses.js` me list aur `lastId` hain; use aap badal nahi sakte.

| Request | Status | Jawab |
|---|---|---|
| `GET /pauses` | `200` | list, jaisi abhi hai |
| `POST /pauses` | `201` | naya pause, agle id ke saath |
| `DELETE /pauses/2` | `204` | koi body nahi; pause 2 hat gaya |
| `DELETE /pauses/99`, aisa id nahi hai | `404` | `{"error": "No such pause"}` |

- Usi pause ko doosri baar delete karna bhi `404` hai. `/pauses/2abc` bhi: sirf poora id chalta hai.
- `404` se kuch nahi badalta, aur `204` sirf usi ek pause ko hatata hai.
- Ek id ek hi baar diya jaata hai, phir kabhi nahi, chahe uska pause delete ho chuka ho. `lastId` wo aakhri id hai jo server chalne se pehle diya gaya. Pehle naye pause ko usse ek zyada milta hai, uske baad wale ko ek aur zyada.

**Example.** `POST /pauses` par `{"customer": "Rohan Apte", "date": "2026-03-20"}` bhejne ka jawab:

```json
{"id": 4, "customer": "Rohan Apte", "date": "2026-03-20"}
```

Uske baad pause 4 delete ho jaaye, to agla naya pause number 5 hai.
