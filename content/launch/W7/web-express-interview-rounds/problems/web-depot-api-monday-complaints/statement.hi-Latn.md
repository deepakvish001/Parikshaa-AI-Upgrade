Pune ka ek bus depot ek chhoti API par chalta hai. Somvaar ko chaar logon ne phone kiya:

1. **Workshop:** "Yahan do bus khadi hain. Hamari screen kehti hai `No such bus`."
2. **Farida, duty clerk:** "Meri bus workshop me thi, isliye mana kar diya. Maine doosri bus le li. Shaam ko driver list me do baar tha."
3. **Vinod, fuel pump:** "Maine galti se chhoti reading daal di. App ne kaha save ho gayi. Phir kisi ka kuch nahi chala, jab tak server dobara start nahi hua."
4. **Manager:** "Lunch ke baad list se aadhi duties gayab thi. Restart ke baad sab wapas aa gayi."

**Chaaron galtiyan theek karo**, `server.js`, `buses.js` aur `duties.js` me. Jo aaj chalta hai wo waise hi chalta rahe. `store.js` sahi hai aur badla nahi ja sakta. `express` use karo; server `process.env.PORT` par sunta hai.

**Niyam**

| Request | Jawab |
|---|---|
| `GET /buses` | saari buses |
| `GET /buses/workshop` | jinka `state` `workshop` hai |
| `GET /buses/:no` | wo bus |
| `POST /buses/:no/reading` `{"km": 81302}` | bus, naye `km` ke saath; pichli reading se kam ho to `409` |
| `GET /duties` | saari; `?shift=evening`, `?bus=4120` ya dono ke saath sirf wahi |
| `POST /duties` `{"bus": "4120", "driver": "Rekha More", "shift": "evening"}` | `201`, `Location` aur duty; workshop wali bus ke liye `409` |
| `DELETE /duties/:id` | `204` |

- Bus ya duty hai hi nahi: `404`. Body galat: `400`. Jis request ko mana kiya, usse kuch nahi badalta.
- Error aisa hota hai: `{"error": "No such bus"}`; code ke words waise hi rakho.
