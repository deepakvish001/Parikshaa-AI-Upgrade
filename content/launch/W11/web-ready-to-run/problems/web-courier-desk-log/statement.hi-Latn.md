"Mera parcel chaar baj kar das minute par mana hua," ek customer kehti hai. Log me hazaar lines hain, aur koi nahi jaanta ki uski kaun si hain. **`log.js` aur `server.js` ka log poora karo.** Routes pehle se chalte hain. `shelf.js` diye gaye `log` se apni lines khud likhta hai.

**Har line** ek JSON object hai, jo `print.js` ke `print(line)` se print hoti hai:

```
{"level":"info","time":"2026-12-28T10:40:07.512Z","message":"parcel weighed","requestId":"desk-7","to":"Surat","grams":900}
```

`level`, `time` (abhi ka), `message`, `requestId`, phir jo fields diye gaye.

**Request ki id**

- Caller use `X-Request-Id` me bhej sakta hai: 1 se 40 letters, digits ya `-`. Warna nayi banao.
- Har jawab use `X-Request-Id` me wapas deta hai.
- Ek request ki har line me uski id hoti hai, `shelf.js` wali me bhi, aur kai requests saath chalein tab bhi.

**`server.js` ki lines**, bas yahi:

- Har request ke jawab ke baad: message `request`, `method`, `path` (`?` aur uske aage ka hissa nahi), `status`, aur `ms`, ek poora number. Level `info` hai, status 400 se `warn`, 500 se `error`.
- Jawab `500` ho to usse pehle: level `error`, message `failed`, aur error ka message `error` me.

**Log me na password, na token.** `password` ya `token` naam ka field kitna bhi andar ho, usme `"[hidden]"` hota hai. Tooti JSON body aur anjaan address ki bhi line hoti hai. Aap `express` use kar sakte hain.
