Ek housing society ke teen pages ek hi flat ke hote hain: name plate, dues, aur main door kholne wala button. Demo ke liye har koi records ka pehla person tha. **`who.js` me `needPerson` likho.** Wo teeno routes se pehle chalta hai, pata karta hai ki request kisne bheji, aur jo logged in nahi hai use rok deta hai.

| Request | Jawab |
|---|---|
| `GET /my/flat` | `200` aur `{"flat": "D-204", "name": "Zoya"}` |
| `GET /my/dues` | `200` aur `{"flat": "D-204", "due": 2400}` |
| `POST /my/door` | `200`, aur door khulta hai |

- Person logged in hai: `findPerson` ka result `req.person` me rakho aur aage badho.
- Cookie nahi hai, tooti hui hai ya id anjaan hai: `401` aur bilkul `{"error": "Please log in"}`. Route chalna nahi chahiye: door band rahe.
- Person **har** request par records se aata hai. Naya naam ya flat turant dikhta hai.
- Jise records se hata diya gaya, use bhi wahi `401` milta hai, aur uska session `sessions` se nikal jaata hai.
- Bahut log ek saath poochte hain. Har ek ko sirf apna flat dikhta hai.

Diya hua hai: `sessions`, ek `Map` jo cookie `sid` ki id se person ki id batata hai, aur `await findPerson(personId)`, jo 30 ms leta hai aur `{id, name, flat}` ya `null` deta hai. `POST /login` chalta hai. `/practice` wale paths person ko badalte ya hataate hain, aur sessions aur door khulne ki ginti dete hain.

Packages: `express`, aur `req.cookies` ke liye `cookie-parser`. Server `process.env.PORT` par sunta hai.
