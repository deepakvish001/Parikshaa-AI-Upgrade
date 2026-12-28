Ek housing society ke guard room me ek tablet rakha hai. Ek subah Dorji ghar chale gaye aur logout karna bhool gaye. Kuch ghante baad ek visitor ne tablet uthaya aur padh liya ki andar kaun hai. End sirf cookie ka hai, aur copy ki hui cookie use nahi maanti.

**`session.js` ko aise badlo ki har session ko server khud khatam kare.** Jo limit pehle aaye, wahi use khatam karti hai:

| Login | Bina use ke | Har haal me | Cookie `sid` |
|---|---|---|---|
| Normal | 30 minutes | 12 hours | na `Max-Age`, na `Expires` |
| `"remember": true` | 7 days | 30 days | `Max-Age=2592000` (30 days) |

- Jis request ko andar aane diya, wo use gini jaati hai. Tab pehli limit phir zero se shuru hoti hai, doosri kabhi nahi.
- Theek limit par session khatam hai: 29 minutes ke baad zinda, 30 ke baad nahi.
- Khatam session phir kabhi zinda nahi hota. Agli baar uski id aate hi wo `sessions` se hat jaata hai.
- Har login ka apna time hai, ek hi guard ke do logins ka bhi.
- Cookie me `HttpOnly`, `Secure`, `SameSite=Lax` aur `Path=/` bane rehte hain.

`POST /login` `startSession` ko bulata hai, aur `GET /inside` `findSession` ko. Zinda session ko `200` aur `{"guard": "Dorji", "inside": ["Plumber for B-302", "Milk van"]}` milta hai, baaki sabko `401`.

Time `clock.js` ka `now()` hai. `POST /practice/clock` ko `{"minutes": 29}` bhejo to time aage badhta hai. Saath me `"times": 24` bhi ho to wo yahi 24 baar karta hai, aur har baar ke baad aapka session use karta hai.

Packages: `express` aur `cookie-parser`. Server `process.env.PORT` par sunta hai.
