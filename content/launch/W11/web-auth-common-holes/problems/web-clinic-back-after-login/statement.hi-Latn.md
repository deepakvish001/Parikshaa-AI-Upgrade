Kavita `/appointments?day=2027-01-12` kholti hai, login karti hai, aur usi din ke page par pahunchti hai. Ye achha hai. Par login har baat maan leta hai: aage kahan jaana hai, aur email ya password kaisa dikhta hai. **`login.js` theek karo**; baaki files di hui hain.

| Request | Jawab |
|---|---|
| `POST /login`, saath me `email`, `password`, `next` | `303`, `next` par, aur cookie `sid` |
| `GET /login?next=…`, login nahi hua | `200`, form, jisme `next` hidden field me hai |
| `GET /login?next=…`, login ho chuka hai | `303`, `next` par |

Page form bhejta hai, phone app JSON. Dono ko ek jaise jawab milte hain.

**`next`** sirf hamari apni site ka path ho sakta hai:

- Wo `/` se shuru hone wala text hai.
- Uske baad ka character na `/` hai na `\`. Browser `//pharmacy.example` ko doosri site padhta hai.
- Usme koi control character nahi, jaise tab.

Aisa path bina badle use hota hai. Baaki kuch bhi ho, ya `next` ho hi nahi, to `/` par jao. Galat `next` kabhi error nahi hota.

**`email` aur `password`** text hone chahiye. Ek bhi gayab, list ya object ho: `400`. Email ya password galat: `401`. Dono ki body `{"error": "…"}` hai, words aapke apne, aur cookie nahi.

**Example.** `/appointments?day=2027-01-12#7`: `303`, theek usi par. `https://pharmacy.example/login`: `303`, `/` par.

Aap `express`, `cookie-parser` aur `zod` use kar sakte hain.
