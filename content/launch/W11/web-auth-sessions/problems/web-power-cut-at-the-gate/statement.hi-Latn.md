**`sessions.js` phir se likho taaki sessions restart ke baad bhi rahein, aur file ki copy se kuch na khule.** Abhi wo sirf memory me hain; pehli marammat ne ids file me likhi, jise kisi ne copy kar liya.

| Function | |
|---|---|
| `start(personId)` | nayi random id deta hai, jo cookie `sid` me jaati hai |
| `find(id)` | person ki id, ya `undefined` |
| `end(id)` | sirf yahi session khatam karta hai, aur hamesha ke liye: restart use wapas nahi laata |

`records.js` rows ki ek list `sessions.json` me rakhta hai: `readRows()` unhe deta hai, `saveRows(rows)` unhe likhta hai. Ek row bilkul aisi hai:

```json
{ "idHash": "c1f0…", "personId": "p3", "startedAt": 1769949000000 }
```

- `idHash` id ke text ka SHA-256 hai, hex me. `startedAt` time hai, milliseconds me.
- Id khud file me kahin nahi hai, aur cookie me hash bhejo to wo ek anjaan id hai.
- Ek session file me pehle se hai: `sid=practice-id-of-tashi` ke saath `GET /me` ka jawab `200` aur `{"flat": "B-305", "name": "Tashi"}` hai. Session na ho to jawab `401` hai.
- `id` wahi hai jo cookie me tha: kuch nahi, kachra, object bhi. Tab `find` `undefined` deta hai aur `end` kuch nahi badalta.

`GET /practice/copied-file` chor ban kar dekhta hai: file ka har text id ki tarah bhejta hai aur batata hai ki kitne khule.

Packages: `express` aur `cookie-parser`. Server `process.env.PORT` par sunta hai.
