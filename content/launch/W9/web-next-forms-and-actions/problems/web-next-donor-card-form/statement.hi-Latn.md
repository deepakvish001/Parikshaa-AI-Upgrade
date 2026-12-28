Donor apna naam, mobile number aur blood group likhta hai. Ek digit chhoot jaata hai, page kuch nahi kehta, aur saare field phir khaali. Bahut log wahin chhod dete hain. `components/donor-form.tsx` aur `app/actions.ts` me is form ko sabar wala banao.

**Rules**, jo server par check hote hain. Toote hue saare rules ek saath dikhte hain, har ek apne field ke neeche:

| Field | Rule | Message | Message ki `id` |
|---|---|---|---|
| **Name** | khaali ya sirf spaces na ho | `Write your name.` | `name-error` |
| **Mobile number** | 10 digits, pehla 6 se 9; spaces nahi gine jaate | `Write a mobile number of 10 digits.` | `mobile-error` |
| **Blood group** | `GROUPS` me se ek | `Choose a blood group.` | `group-error` |

- Galat field par `aria-invalid="true"` hota hai, aur uska `aria-describedby` apne message ka naam leta hai. Field sahi hote hi message hat jaata hai.
- Galti ke baad har field me wahi rehta hai jo likha ya chuna gaya tha.
- Sahi form ke baad donor rakha jaata hai, fields khaali hote hain, form ke upar logon ka number sahi hota hai, aur page aisa kehta hai: `Thank you, Anita Joshi. We will call 9876543210.`
- Page dobara load nahi hota. Phir bhi slow phone par form ko **script aane se pehle** bhi chalna chahiye.

**Example.** `Anita Joshi`, `98765` aur `AB-` se ek hi message aata hai, mobile number ke neeche. Teeno values wahin rehti hain.
