**`server.js` theek karo taaki wo gateway ke peeche bhi chale aur bina uske bhi.** Gateway customer se `https` me aur humse `http` me baat karta hai. Uske aane ke baad har subah teesra customer "Two pickups from you are waiting already" sunta hai, aur jawab ke links khulte nahi.

**Do settings.** Dono alag baatein hain.

| Setting | Matlab |
|---|---|
| `BEHIND_GATEWAY` `true` hai | Har request gateway se aati hai. Koi aur value ho, ya kuch na ho, to callers seedhe hamare server tak aate hain |
| `NODE_ENV` `production` hai | Asli customers. Koi aur value ho, ya kuch na ho, to laptop ya rehearsal hai |

**Gateway kya karta hai.** Apne caller ka address wo `X-Forwarded-For` ke **aakhir** me likhta hai, pehle se likhe ke baad: `10.0.0.9, 203.0.113.20`. `X-Forwarded-Proto` aur `X-Forwarded-Host` wo naye sire se likhta hai, jo customer ne use kiya. Par aise headers koi bhi bhej sakta hai, use bhi, hume bhi.

`{"street": "Buxi Bazaar"}` ke saath `POST /pickups` ka jawab `201` hai:

```
{"id": "…", "address": "203.0.113.20", "link": "https://pickup.example/pickups/…"}
```

- `address` customer ka asli address hai, jise koi khud chun nahi sakta. `book.js` isi se ginta hai. Bina gateway: connection ka address.
- `link` waise hi shuru hota hai jaise customer ki apni request. Bina gateway: `http` aur `Host` header.
- Cookie `pickup` `HttpOnly` aur `SameSite=Lax` hai. Production me `Secure` bhi, baaki jagah kabhi nahi.
- `500` ka jawab production me `{"error": "Something went wrong"}` kehta hai, aur baaki jagah error ka message. Error dono me hamare log me jaata hai. Baaki errors waise hi rahein.

Aap `express` use kar sakte hain.
