Parcel toota hua pahunche to Madurai ka office claim leta hai, aur staff use pay karta hai. `app.js` sahi hai. Sab theek chale to kya hota hai, uska test pehle se hai; office kya **mana** karta hai, uska nahi. **`app-test.js` me tests jodo** taaki wo har sahi `app.js` par green rahe, aur koi refusal galat ho to red.

| Request | Kaun | Jawab |
|---|---|---|
| `POST /claims`, body `{"slip": "MDU-51", "rupees": 800}` | customer, staff | 201 aur claim: `id`, `slip`, `rupees`, `status` `"open"` |
| `GET /claims` | staff | 200 aur saare claims ki list |
| `POST /claims/:id/pay` | staff | 200 aur claim, ab `"paid"` |

Header `authorization: Bearer phone-of-asha` customer hai, `Bearer desk-of-meena` staff hai.

| Kya mana hai | Status |
|---|---|
| Kisi bhi request par token nahi, ya aisa token jo kisi ka nahi | 401 |
| Customer wo maange jo sirf staff kar sakta hai | 403 |
| Staff aisa claim pay kare jo hai hi nahi | 404 |
| Naya claim jiska `rupees` 1 se 5000 tak ka poora number nahi | 400 |

**Refusal ke baad kuch nahi badla hota**: koi claim naya nahi, koi paid nahi.

Inka waada nahi hai: error ke shabd, id kaisi dikhti hai, zyada fields, list ka order. Har jawab JSON hai. Har `createApp()` bina kisi claim ke shuru hota hai.

Saare tests green hon to `node app-test.js` exit code 0 se khatam hota hai. Checks tumhari file ko `app.js` ki doosri copies ke saath chalate hain: sahi copies, jinme se ek alag tarike se likhi hai, aur aisi copies jinke kisi refusal me ek bug hai.

Example: Asha apna claim khud pay karna chahti hai. Jawab 403 hai, aur claim ab bhi `"open"` hai.
