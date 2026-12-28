Har saal ek society ke admins naye logon ko apna role dekar hat jaate hain. Pichhle saal ke dono admins ne ek hi pal me ek doosre ko nikaal diya, aur naya admin banane wala koi nahi bacha.

**`committee.js` ke teen routes ko aise badlo ki society me hamesha kam se kam ek admin rahe.**

| Request | Kaun | Jawab |
|---|---|---|
| `PUT /people/:id/role`, body me `role`: `admin` ya `resident` | admin | `200` aur person |
| `DELETE /people/:id` | admin | `204` |
| `DELETE /me` | koi bhi jo logged in hai | `204` |

```json
{"id": "p1", "flat": "D-204", "name": "Ambika", "role": "admin", "state": "member"}
```

- Admin wo hai jiska role `admin` ho **aur** state `member` ho, `waiting` ya `left` nahi.
- Jo jaata hai ya nikaala jaata hai wo list me rehta hai, apne role ke saath, aur uski state `left` ho jaati hai.
- `401`: login nahi hai, ya bhejne wala ja chuka hai. `403`: admin nahi hai. `400`: koi aur role. `404`: aisa koi person nahi, ya wo ja chuka hai.
- `409`: koi admin nahi bachega. Kuch nahi badalta. Admin apni id bhi bhej sakta hai.

Ek hi pal me aayi requests ek ke baad ek gini jaati hain, order koi bhi ho. Har request ko list, aur apna bhejne wala, waisa hi milta hai jaisa pichhli ne chhoda. Jab sirf do admin hon:

- Dono ek doosre ka role hataate hain: `200`, `403`.
- Dono ek doosre ko nikaalte hain: `204`, `401`.
- Dono jaate hain: `204`, `409`.

Errors `{"error": "…"}` hain. `login.js` me `whoIs(req)` ek promise deta hai: bhejne wala jaisa abhi hai, ya `null`. `people.js` ka har function 30 ms leta hai. Packages: `express`, `cookie-parser`. Server `process.env.PORT` par sunta hai.
