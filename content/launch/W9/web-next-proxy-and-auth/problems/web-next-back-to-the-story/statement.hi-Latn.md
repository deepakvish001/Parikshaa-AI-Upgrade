Nadipur Today ke signed-in readers purane akhbaar dekh sakte hain, jaise `/archive/ghat`. Koi dost unhe kisi story ka address bhejta hai. Wo sign in karte hain, front page par pahunch jaate hain, aur story kho jaati hai.

**Reader ko wahin wapas lao jahan wo ja raha tha.** Address ka rule `lib/come-back.ts` me likho. Use archive page, sign-in page, uske form aur `app/actions.ts` me use karo.

- Session ke bina archive page reader ko `/sign-in?next=…` par bhejta hai. `next` me page ka path aur poori query hoti hai.
- **Sign in** ke baad reader theek isi address par hota hai. Tab bhi, jab pehla password galat tha.
- Jo reader pehle se signed in hai aur `/sign-in` kholta hai, wo turant aage jaata hai, isi rule se.

Hamare sign-in page ka link koi bhi kisi ko bhej sakta hai, isliye `next` sirf **hamari apni site** ke page par le ja sakta hai. Baaki har case me reader `/` par jaata hai:

| `next` | Kahan jaata hai |
|---|---|
| `/archive/tekdi` | `/archive/tekdi` |
| nahi hai, khaali hai ya do baar diya hai | `/` |
| `https://other.example`, `javascript:alert(1)` | `/` |
| `//other.example`, `/\other.example` | `/` |
| ek slash, ek tab, phir `/other.example` | `/` |

Try karne ke liye `meera@nadipur.example` aur `river-boat-lamp` se sign in karo.

**Example:** Meera `/archive/ghat?year=1998&page=2` kholti hai, sign in karti hai, aur `/archive/ghat?year=1998&page=2` par "The first ferry after the flood" padhti hai.
