Ek housing society ka office gate, pool aur parking ke liye passes sign karta hai. Sunday ko gate ek pool wale pass se khul gaya, aur ek aise pass se bhi jo kisi ne ghar baithe likha tha. **`check.js` me `checkPass(pass)` ko theek karo.** Sahi pass ka payload wo object ki tarah deta hai, warna `null`.

Office apni private key se sign karta hai, jo aur kisi ko kabhi nahi dikhti. Public key aisa signature sirf check karti hai, isliye wo sabke paas ho sakti hai. `office.js` ka `publicKey` uska text hai.

| Request | Jawab |
|---|---|
| `POST /passes`, saath me `flat`, `name`, `places` | `201` aur `{"pass": "…"}` |
| `POST /gate`, `Authorization: Bearer <pass>` ke saath | `200` aur `{"open": true, "flat": "C-105", "name": "Nafisa"}`, ya `401` |

Gate aur pool dono ke pass me yeh hota hai:

```json
{"iss": "society-office", "aud": ["gate", "pool"], "sub": "C-105", "name": "Nafisa", "iat": 1770003000, "exp": 1770031800}
```

Gate tabhi khulta hai jab yeh sab sach ho:

- Pass `RS256` se aur office ki private key se sign hua hai. Kisi aur tarah ka signature nahi chalta, pass apne baare me kuch bhi kahe.
- `iss`, yaani pass kisne diya, `society-office` hai. Wahi key `builder-office` ke liye bhi sign karti hai: wo hamare gate ke liye nahi hai.
- `aud`, yaani jagah, bilkul `gate` hai, ya aisi list hai jisme bilkul `gate` ho.
- `exp` maujood hai, aur `clock.js` ke `now()` se baad ka hai.

Baaki sab par `null`, chahe kachra aaye ya kuch aaye hi nahi.

`/practice` wale paths jhoothe passes banate hain aur ghadi aage badhate hain. Packages: `express`, `jsonwebtoken`. Server `process.env.PORT` par sunta hai.
