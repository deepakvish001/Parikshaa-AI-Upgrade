**`server.js` me cook ki menus aur notes wali poori notebook padhne layak banao.** Notes me sections hain, unke andar pages ya aur sections, kitni bhi gehrai tak; abhi sirf theek do naam gehre notes khulte hain. Notebook `notebook.js` me hai, use badal nahi sakte. Usme object section hai aur text page.

| Request | Status | Jawab |
|---|---|---|
| `GET /menus` | `200` | poora `menus`, jaise abhi |
| `GET /menus/monday` | `200` | us din ka menu |
| `GET /menus/sunday`, jo `menus` me nahi | `404` | `{"error": "No such day"}` |
| `GET /notes` | `200` | notes ke naam: `{"names": ["masala", "portions", "gas"]}` |
| `GET /notes/masala/garam`, ek section | `200` | uske andar ke naam: `{"names": ["ratio", "roasting"]}` |
| `GET /notes/gas`, ek page | `200` | uska text: `{"text": "…"}` |
| aisa naam jo wahan hai hi nahi, kitna bhi gehra | `404` | `{"error": "Not in the notebook"}` |

- Naam `notebook.js` ke kram me aate hain. Khaali section `{"names": []}` deta hai, aur khaali page `{"text": ""}`.
- Page ke neeche kuch nahi hota: `/notes/gas/price` par `404` hai.
- Wahi hai jo Vandana ne likha. `/notes/constructor` par `404` hai, aur `/menus/constructor` par bhi.
- Naam me space ya `/` ho sakta hai. Page "1/2 plate" ko `/notes/portions/1%2F2%20plate` se maanga jaata hai.

**Example.** `GET /notes/portions/rice` ka jawab:

```json
{"text": "120 g dry for one tiffin"}
```
