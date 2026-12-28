Reception ki Farida apna password bhool gayi hai. Wo apna email likhti hai, link wali chitthi paati hai, aur naya password chunti hai. Code achhe din par chalta hai, par logon ke accounts ke saath laaparwah hai. **`reset.js` theek karo**; baaki har file di hui hai.

| Request | Body | Jawab |
|---|---|---|
| `POST /forgot` | `{"email"}` | `202` aur neeche wala JSON |
| `POST /reset` | `{"token", "password"}` | `204`, koi cookie nahi |

```json
{"message": "If this email is with us, a letter is on its way."}
```

- Anjaan email ko **wahi status aur body** milti hai, par chitthi nahi. `email` text na ho: `400`.
- Link `<SITE_URL>/reset?token=<token>` hai, token me kam se kam 32 random bytes hain, jaise abhi.
- `saveLink` `links.json` me likhta hai. Us file me token khud nahi hona chahiye, sirf uska SHA-256.
- Link ek baar aur 15 minute tak chalta hai: 14 min 59 s baad abhi bhi, 15 min 0 s baad nahi.
- Use ho chuka, der se aaya, anjaan ya gayab token: `400`.
- Password 10 characters se chhota, gayab, ya text nahi: `400`, aur **link sahi rehta hai**.
- Har `400` ki body `{"error": "…"}` hai, words aapke apne.
- Reset kisi ko login nahi karta.

Aap `express` aur `zod` use kar sakte hain, aur `Date.now()` ki jagah `bench.js` ka `now()`. `/bench/...` sirf is exercise ke liye hai: wo ghadi aage badhata hai aur outbox dikhata hai. Asli server me aisa kuch nahi hota.
