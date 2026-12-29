**`check.js` me `matches(password, kept)` likho**: ek promise jo `true` de jab `kept` isi password se bana ho, warna `false`. Server password nahi, sirf `scrypt` se bana text rakhta hai, jo jaan-boojhkar dheema hash hai.

`kept` ek text hai. Jab wo sahi-salaamat ho, to usme chhe hisse hote hain, jinke beech me `$` hai:

`scrypt$1024$8$1$<salt>$<hash>`

| Hissa | |
|---|---|
| `scrypt` | kism |
| `1024`, `8`, `1` | options `cost`, `blockSize`, `parallelization` |
| `<salt>` | random bytes jo milaye gaye the, `base64url` me |
| `<hash>` | jo 32 bytes bane, `base64url` me |

- Teeno numbers har record me alag ho sakte hain.
- `node:crypto` ke `scrypt` se hash dobara banao, aur dono hashes ko usi ke `timingSafeEqual` se compare karo.
- Kharab text par `false` aata hai, password chahe jo ho: khaali text, chhe hisse na hon, koi aur kism, aise numbers jinhe `scrypt` mana kar de, ya hash jo 32 bytes ka na ho.

`server.js` diya hua hai. `POST /login` ko

```json
{"badge": "N-07", "password": "lantern by the east gate"}
```

bhejne par `200` aur `{"badge": "N-07", "name": "Bhimrao"}` milta hai. Jab `matches` `false` deta hai to jawab `401` hai. Guards `guards.json` me hain; `N-12` ka password `three dogs near the pump` hai. Yahan cost chhoti hai, practice ke liye. Server `express` use karta hai aur `process.env.PORT` par sunta hai.
