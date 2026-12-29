**`server.js` theek karo** taaki `201` tabhi jaaye jab lane draw sach me save ho, aur save mana hone par server band na ho. Book, `book.js`, badal nahi sakte. Server `process.env.PORT` par sunta hai.

`saveDraw(draw)` promise deta hai. Book **mana** kar sakti hai: tab promise reject hota hai. Usme do heats ki jagah hai (`BOOK_ROOM`), to teesri mana hoti hai. Book me pehle se maujood heat ko naya draw hamesha mil sakta hai.

| Request | Body | Save hua | Mana hua |
|---|---|---|---|
| `POST /draws` | ek draw | `201` aur draw | `500` |
| `POST /sessions` | draws ki list | `201` aur `{"saved": 2}`, yaani kitne | `500` |

- `201` matlab draw **ab book me hai**: agla `GET /draws/:heat`, jo ready hai, use paata hai.
- `500` ke saath `{"error": "Something went wrong"}` jaata hai, jo `server.js` ka aakhri function pehle se bhejta hai.
- List ka koi bhi draw mana ho to jawab `500`. Baaki draws save hon ya nahi, dono chalega.
- Mana hone ke baad bhi server chalta hai.

Body hamesha sahi hoti hai. `POST /draws`, body

```json
{"heat": "200m-girls-1", "bibs": [118, 204, 131]}
```

ka jawab `201` aur wahi draw.
