**`cors.js` me `allowPages` poora karo taaki kuch doosri sites ke pages hamare khaali appointment slots padh sakein.** Abhi unka browser hamara jawab unhe deta hi nahi.

Ye har route se pehle chalta hai. `ALLOWED` me wo origins hain jo hamare jawab padh sakte hain. Origin yaani scheme, host aur port teeno saath, aur browser ise header `Origin` me bhejta hai.

| Request ka `Origin` | Jawab |
|---|---|
| `ALLOWED` me se bilkul ek | Hamesha jaisa, saath me `Access-Control-Allow-Origin` jisme **wahi ek** origin ho |
| Koi aur, ya `null` | Wahi status aur wahi body, `Access-Control-Allow-Origin` ke **bina** |
| Hai hi nahi (koi program, ya hamara apna page) | Phir wahi, `Access-Control-Allow-Origin` ke bina |

Har jawab par, ijaazat ho ya na ho, `Vary: Origin` bhi hota hai: ye cache ko batata hai ki jawab poochne wale par nirbhar hai.

**Example.** `GET /slots?day=2027-01-13`, saath me `Origin: https://gupta-chemist.example`, to milta hai `200`, `Access-Control-Allow-Origin: https://gupta-chemist.example`, `Vary: Origin` aur

```json
{"day": "2027-01-13", "slots": [{"time": "17:00", "doctor": "Dr Meera Nair"}]}
```

List settings se aati hai aur badlegi: code me koi origin mat likho. Server `express` use karta hai aur `process.env.PORT` par sunta hai.
