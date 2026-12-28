June me Ahmedabad ke school saikdon bus pass ek saath mangwate hain. 500 pass chhaapne me printer ko bees minute lagte hain; koi page ek jawab ke liye itna nahi ruk sakta. **`prints.js` me teeno routes likho.** Baaki sab taiyaar hai: `server.js` `process.env.PORT` par sunta hai aur JSON body padhta hai.

| Request | Jawab |
|---|---|
| `POST /prints`, saath me `{"school": "Navjivan School", "passes": 500}` | Turant: `202`, `Location: /prints/1` aur print. `school` text nahi hai ya khaali hai, ya `passes` 1 se 2000 tak ka poora number nahi hai: `400` |
| `GET /prints/:id` | `200` aur print jaisa abhi hai |
| `GET /prints/:id/events` | `200` aur neeche wali stream |

Anjaan id: `404`. Error ki body `{"error": "..."}` hai. Ek print:

```json
{"id": 1, "school": "Navjivan School", "printed": 0, "total": 500, "done": false}
```

**Stream** me `Content-Type: text/event-stream` aur `Cache-Control: no-cache` hai. Ek event yaani `data: ` wali ek line, uske aage print JSON me, aur phir ek khaali line.

- Pehla event turant aata hai: print jaisa abhi hai. Phir har baar jab **ye** print aage badhe, ek aur.
- `"done": true` wale event ke baad server jawab khatam karta hai. Wo pehla event bhi ho sakta hai.
- Page chala jaaye to printer par uska listener bhi hat jaata hai. Printing aur baaki pages chalte rehte hain.

`printer.js` aapko progress batata hai; sab try karne ke routes `server.js` me hain. Aap `express` aur Node ke apne modules use kar sakte hain.
