Ravi ke second-hand book stall ki ek chhoti API hai. Sunday ko poora market ek hi server ban kar chalta hai, aur Ravi ka hissa uske andar kahin laga hota hai. **`app.js` aur `books.js` poora karo**, taaki dono files bina badle kahin bhi use ho sakein.

- `books.js` `books` export karta hai: ek `Router` jisme kitaabon ke teen routes hain. Router ko **jis bhi address** par lagao, ye chalte hain.
- `app.js` `app` export karta hai, jo `books` ko `/books` par serve karta hai. Ye khud kabhi listen nahi karta.
- `server.js` `process.env.PORT` par sunta hai. Ye, `stock.js` (`all()`, `find(id)`, `add(book)`) aur `books.json` diye hue aur read-only hain.

| Request | Jawab |
|---|---|
| `GET /books` | `200` aur saari kitaabon ki list |
| `GET /books/:id` | `200` aur kitaab, ya `404` aur `{"error": "No such book"}` |
| `POST /books`, body `{"title": "Atlas", "price": 150}` | `201`, nayi kitaab, aur ek `Location` header |

`Location` wo address hai jahan nayi kitaab padhi ja sakti hai, pehle `/` se shuru hone wala path:

- `POST /books` se `{"id": 4, "title": "Atlas", "price": 150}` aur `Location: /books/4` milta hai.
- Koi server `app` ko `/market` par lagaye to `POST /market/books` se `/market/books/4` milta hai.
- Apne `express.json()` wala koi server sirf router ko `/sunday` par lagaye to ye `/sunday/4` hai.
- `?` aur uske baad ka hissa isme nahi aata: `POST /books?from=phone` se bhi `/books/4` milta hai.

Yahan bheji gayi har body sahi hai, aur address ka har id ek poora number hai. `GET /` jaisa hai waisa hi rahega. Aap `express` import kar sakte hain.
