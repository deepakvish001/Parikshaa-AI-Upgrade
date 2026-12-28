Nagpur ki city bus site par purana notice phone me hi reh jaata hai, aur office network ka shared cache ek passenger ka balance doosre ko dikha sakta hai. **`server.js` poora karo** taaki har jawab ke saath sahi `Cache-Control` header jaaye.

| Jawab | Kaun rakh sakta hai, kitni der | Directives |
|---|---|---|
| `GET /fares` | Koi bhi, 1 ghanta | `public`, `max-age=3600` |
| `GET /passes/:no` | Sirf passenger ka apna browser, 1 minute | `private`, `max-age=60` |
| `GET /buses/:no/place` | Koi nahi | `no-store` |
| Jis file ke naam me hash hai | Koi bhi, 1 saal, dobara poochhna nahi | `public`, `max-age=31536000`, `immutable` |
| Baaki har file, aur `/` wala page | Rakh sakte hain, par har use se pehle poochho | `no-cache` |
| Har `404` | Koi nahi | `no-store` |

- Sirf row ke directives bhejo, order kuch bhi ho.
- Yahan **hash** matlab do dots ke beech `0-9` aur `a-f` me se chhah characters: `app.4f2a91.js`. `print.min.css` me nahi hai. Agli release me doosri files aayengi.
- Body jaisi hai waisi hi rahe. Unknown pass, bus, file ya address par `404` aur `{"error": "Not found"}`.

Example: `GET /passes/NG-2041` ka jawab `200` hai, saath me

```
Cache-Control: private, max-age=60

{"holder": "Asha Patil", "balance": 340}
```

Files `public` me hain, data `data.js` me. Server `process.env.PORT` par sunta hai. Aap `express` aur Node ke apne modules use kar sakte hain.
