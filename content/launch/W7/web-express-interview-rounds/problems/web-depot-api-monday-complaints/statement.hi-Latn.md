Bus depot ki ek chhoti API me chaar logon ne ek-ek gadbad batayi:

1. **Workshop:** "Yahan do bus khadi hain. Hamari screen kehti hai `No such bus`."
2. **Farida, duty clerk:** "Meri bus workshop me thi, isliye mana kar diya. Maine doosri bus le li. Shaam ko driver list me do baar tha."
3. **Vinod, fuel pump:** "Maine chhoti reading daali. App ne kaha save ho gayi. Phir server restart tak kisi ka kuch nahi chala."
4. **Manager:** "Lunch ke baad list se aadhi duties gayab thi. Restart ke baad sab wapas aa gayi."

**`server.js`, `buses.js` aur `duties.js` me chaaron galtiyan theek karo.** Jo aaj chalta hai wo chalta rahe. `store.js` sahi aur locked hai. `express` use karo; server `process.env.PORT` par sunta hai.

| Request | Jawab |
|---|---|
| `GET /buses` | saari buses |
| `GET /buses/workshop` | jinka `state` `workshop` hai |
| `GET /buses/:no` | wo bus |
| `POST /buses/:no/reading` `{"km": 81302}` | bus, naye `km` ke saath; pichli reading se kam ho to `409` |
| `GET /duties` | saari; `?shift=evening`, `?bus=4120` ya dono ke saath sirf wahi |
| `POST /duties` `{"bus": "4120", "driver": "Rekha More", "shift": "evening"}` | `201`, `Location` aur duty; workshop wali bus ke liye `409` |
| `DELETE /duties/:id` | `204` |

- Anjaan bus ya duty: `404`. Galat body: `400`. Mana request kuch nahi badalti.
- Error aisa hota hai: `{"error": "No such bus"}`; code ke words waise hi rakho.
