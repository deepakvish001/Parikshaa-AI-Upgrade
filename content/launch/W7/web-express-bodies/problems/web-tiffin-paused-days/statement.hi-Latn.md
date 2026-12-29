**`server.js` me `DELETE /pauses/:id` likho, aur `POST /pauses` ki id theek karo.** Pause ek din ke liye tiffin rokta hai. Abhi id list ki lambai se banti hai, to do pauses ki id ek ho sakti hai. List aur `lastId` `pauses.js` me hain; use badal nahi sakte.

| Request | Status | Jawab |
|---|---|---|
| `GET /pauses` | `200` | list, jaisi abhi |
| `POST /pauses` | `201` | naya pause, agli id ke saath |
| `DELETE /pauses/2` | `204` | body nahi; pause 2 hat gaya |
| `DELETE /pauses/99`, aisi id nahi | `404` | `{"error": "No such pause"}` |

- Wahi pause dobara delete karna `404` hai. `/pauses/2abc` bhi: sirf poori id chalti hai.
- `404` kuch nahi badalta; `204` sirf usi pause ko hatata hai.
- Ek id dobara kabhi nahi di jaati, pause delete ho jaaye tab bhi. `lastId` server shuru hone se pehle di gayi aakhri id hai. Pehle naye pause ko usse ek zyada, agle ko aur ek zyada.

`POST /pauses` par `{"customer": "Rohan Apte", "date": "2026-03-20"}` ka jawab:

```json
{"id": 4, "customer": "Rohan Apte", "date": "2026-03-20"}
```

Phir pause 4 delete ho, to agla naya pause number 5 hai.
