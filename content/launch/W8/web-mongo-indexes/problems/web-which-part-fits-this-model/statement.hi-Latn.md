Counter par din bhar do sawaal aate hain: "Redmi Note 13 ke liye kya hai?" aur "wo display kahan hai, blue wala?" Dono search sahi parts dete hain, aur dono iske liye shop ke saare 900 parts dekhte hain.

**`parts.js` dobara likho** taaki search sirf wahi dekhe jo wo deta hai. Baaki files taiyaar hain. Ek part, jaisa har jawab me dikhta hai:

```json
{"_id": "P-0002", "name": "Folder display 6.7 inch (green)", "fits": ["Vivo A18", "Oppo Note 13"], "price": 830}
```

| Function | Kaun use karta hai | Kya deta hai |
|---|---|---|
| `partsFor(model)` | `GET /parts?model=Vivo A18` | wo parts jinke `fits` me theek yahi model hai, `_id` se |
| `partsWith(text)` | `GET /parts?word=disp` | wo parts jinke naam ka koi word is text se **shuru** hota hai, `_id` se |
| `addPart(part)` | `POST /parts` | part, jaisa aaya tha |
| `renamePart(_id, name)` | `PATCH /parts/P-0002` | part apne naye naam ke saath, ya `null` (`404`) |

- Word wo hai jo do spaces ke beech hai: `(green)` aur `6.7` bhi words hain. Capital ya small letters se koi fark nahi padta. Jo bhi sign type hua, uska matlab wahi sign hai.
- Documents me aur fields rakh sakte ho, par koi jawab unhe nahi dikhata.
- `prepare()` **har** start par chalta hai, pehli request se pehle. Tab tak parts collection me hote hain.

`GET /meter` batata hai ki usse pehle wali request ka kharcha kitna tha. Jo search `n` parts deta hai, 100 tak, uske liye: `looked` (documents) zyada se zyada `n`, `keys` (indexes me padhi entries) zyada se zyada `2n + 10`.
