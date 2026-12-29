**`offers.js` me offers ke routes likho, aur `books.js` me unhe har kitab ke neeche lagao.** Second-hand book market ka buyer kitab par price offer deta hai. `server.js` books ko `/books` par serve karta hai, aur `GET /books/:bookId` chalta hai.

`:b` kitab ka id hai, `:o` offer ka:

| Request | Jawab |
|---|---|
| `GET /books/:b/offers` | `200` aur is kitab ke offers ki list, koi na ho to `[]` |
| `POST /books/:b/offers` | `201`, naya offer, aur `Location` me uska address |
| `GET /books/:b/offers/:o` | `200` aur offer |
| `DELETE /books/:b/offers/:o` | `204`, aur offer hat gaya |

`POST /books/3/offers` body `{"buyer": "Meena", "rupees": 50}` ke saath `{"id": 4, "bookId": 3, "buyer": "Meena", "rupees": 50}` aur `Location: /books/3/offers/4` deta hai.

- Jo kitab hai hi nahi: chaaron me `404` aur `{"error": "No such book"}`, aur kuch save nahi hota.
- Offer ke ids poore market me ek saath chalte hain. **Doosri** kitab ka offer yahan nahi milta: `404` aur `{"error": "No such offer"}`, jaise us offer par jo hai hi nahi, aur wo apni jagah bana rehta hai.
- Offer kis kitab ka hai, ye address batata hai. Body me `bookId` aaye to use mat maano.
- Jawab me ids numbers hain.

Bheja gaya har `buyer` aur `rupees` sahi hai, aur address ke saare ids poore numbers hain. `store.js`, `server.js` aur `market.json` diye hue aur read-only hain; server `process.env.PORT` par sunta hai. Aap `express` import kar sakte hain.
