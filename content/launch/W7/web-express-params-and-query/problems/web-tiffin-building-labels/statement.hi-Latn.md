Annapurna Tiffins se nikalne wale har crate par ek label lagta hai, building aur uske gate ke saath. Kitchen ka label wala page ek area ki buildings laata hai, phir har ek ka `link` kholta hai. Un links ka jawab dene wala route abhi hai hi nahi. Aur log building ka naam apne mann se rakhte hain, "Wing A/2" ya "50% Tower": wahan link khud hi toota hua hai.

**`server.js` me `link` theek karo aur ek building ka address jodo.** Naam `areas.js` me hain, use aap badal nahi sakte.

| Request | Status | Jawab |
|---|---|---|
| `GET /areas/:area/buildings` | `200` | area ki har building ke `name` aur `link` ki list, `areas.js` ke kram me |
| `GET /areas/:area/buildings/:building` | `200` | us area ki wo building, jaisi `areas.js` me hai |
| dono me se koi bhi, aisa area jo hamare paas nahi | `404` | `{"error": "No such area"}` |
| doosra wala, aisi building jo is area me nahi | `404` | `{"error": "No such building in this area"}` |

- `link` doosri tarah ka address hai, jo `/areas/` se shuru hota hai. Uspar `GET` karne se wahi building khulti hai, dono naamon me chahe jo nishaan hon.
- Do areas me ek hi naam ki building ho sakti hai. Naam poora match hona chahiye, har letter waisa hi.
- Jis area me building nahi, uska jawab `[]` hai.

**Example.** `GET /areas/Camp/buildings/Caf%C3%A9%20Row` "Café Row" maangta hai:

```json
{"name": "Café Row", "gate": "Beside the bakery", "dabbas": 5}
```

`process.env.PORT` par sunne wali line pehle se likhi hai.
