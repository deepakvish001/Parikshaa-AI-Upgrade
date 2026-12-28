School meet ke liye apni saari entries ek hi bundle me bhejte hain. Aaj pehli galat entry par kaam beech me ruk jaata hai: kuch save ho gayi, kuch nahi, aur kisi ko pata nahi kaunsi. **`server.js` me `POST /entries/bundle` poora karo.** `register.js` aur `meet.json` aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

Body `{"entries": [...]}` hai, 1 se 50 entries ke saath. Kuch aur aaye to: `400` aur `{"error": "..."}`. Warna `207` aur `results`, har entry ka ek, usi kram me:

| Result me `status` | Kab |
|---|---|
| `201`, saath me `entry` | save ho gayi |
| `400`, saath me `error` | aisa object nahi jisme do text hon, `athlete` aur `event`, dono khaali na hon |
| `404`, saath me `error` | aisa event nahi |
| `409`, saath me `error` | athlete is event me pehle se hai, ya iski saari `seats` bhar gayi |

- Bundle me pehle aayi sahi entries bhi save ki hui jaisi gini jaati hain: aakhri seats pehle walon ko milti hain.
- **Sab ya kuch nahi**, `?all=true` ke saath: ek bhi entry me galti ho to kuch save mat karo, aur `422` do, `{"error": "...", "faults": [...]}` ke saath, jisme sirf galti wale results hon. Warna `201` aur `results`.
- Do bundle **ek hi pal me** aa sakte hain. Niyam tab bhi wahi hain.
- Errors ke words aapke apne.

**Example.** `{"entries": [{"athlete": "Mina Hansda", "event": "javelin"}, {"athlete": "Rohit Besra", "event": "chess"}]}`: jawab `207` aur

```json
{"results": [
  {"index": 0, "status": 201, "entry": {"id": 3, "athlete": "Mina Hansda", "event": "javelin"}},
  {"index": 1, "status": 404, "error": "There is no event chess"}
]}
```
