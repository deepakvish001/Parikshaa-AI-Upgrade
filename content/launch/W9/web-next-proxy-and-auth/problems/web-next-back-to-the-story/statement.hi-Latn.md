**Sign in ke baad reader ko usi page par wapas lao jahan wo ja raha tha.** Signed-in readers `/archive/ghat` jaise purane akhbaar dekhte hain, par abhi sign in ke baad front page par pahunchte hain. Address ka rule `lib/come-back.ts` me likho. Use archive page, sign-in page, uske form aur `app/actions.ts` me use karo.

- Session ke bina archive page `/sign-in?next=…` par bhejta hai. `next` me page ka path aur poori query hai.
- **Sign in** ke baad reader theek isi address par hota hai, tab bhi jab pehla password galat tha.
- Pehle se signed in reader `/sign-in` khole to turant aage jaata hai, isi rule se.

Hamare sign-in page ka link koi bhi bhej sakta hai, isliye `next` sirf **hamari apni site** ke page par le jaa sakta hai. Warna reader `/` par jaata hai:

| `next` | Kahan jaata hai |
|---|---|
| `/archive/tekdi` | `/archive/tekdi` |
| nahi hai, khaali hai ya do baar diya | `/` |
| `https://other.example`, `javascript:alert(1)` | `/` |
| `//other.example`, `/\other.example` | `/` |
| ek slash, ek tab, phir `/other.example` | `/` |

Try karne ke liye `meera@nadipur.example` aur `river-boat-lamp` se sign in karo.

**Example:** Meera `/archive/ghat?year=1998&page=2` kholti hai, sign in karti hai, aur `/archive/ghat?year=1998&page=2` par "The first ferry after the flood" padhti hai.
