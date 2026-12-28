Neem Tree Clinic ki site par naye patient khud sign up karte hain. Ek chitthi ka link saabit karta hai ki email sach me unka hai, aur tabhi wo booking kar sakte hain. App chalta hai, par uski chitthiyon ka galat istemaal aasaan hai. **`patients.js` theek karo**; baaki har file di hui hai.

| Request | Body | Jawab |
|---|---|---|
| `POST /patients` | `{"name", "email"}` | `201` aur patient, abhi confirmed nahi; ek chitthi jaati hai |
| `GET /confirm?token=…` | | `200` aur page `confirm.html`; **kuch nahi badalta** |
| `POST /confirm` | `{"token"}` | `200` aur `{"id": 1, "confirmed": true}` |
| `POST /bookings` | `{"patientId", "slot"}` | `201` aur booking; us patient ne confirm nahi kiya to `403`, aisa patient hai hi nahi to `404` |

- Link `<SITE_URL>/confirm?token=<token>` hai. `SITE_URL` `process.env` me hai, uske aakhir me `/` nahi hai. Request kuch bhi kahe, link hamari site par hi jaaye.
- Token me `node:crypto` ke kam se kam 32 random bytes hon, hex ya base64url me likhe hue. Koi uska andaza na laga sake, aur koi jawab use na dikhaye.
- Token apne hi patient ko confirm karta hai, ek baar. Use ho chuka, anjaan ya gayab token: `400`.
- Har inkaar ki body `{"error": "…"}` hai, words aapke apne.

Example: `POST /patients` me `{"name": "Kavita Rao", "email": "kavita@post.example"}` bhejne par jawab

```json
{"id": 1, "name": "Kavita Rao", "email": "kavita@post.example", "confirmed": false}
```

`/bench/outbox` sirf is exercise ke liye hai: wo chitthiyan dikhata hai jo bheji jaati. Asli server me aisa kuch nahi hota.
