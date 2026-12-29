**`index.html` me teenon fields ko unka apna `<label>` do.** Abhi `Full name` shabdon par tap karne se kuch nahi hota: wo sirf bold text hai.

| Label ka text | Field ki `id` |
|---|---|
| `Full name` | `reader` |
| `Village` | `home` |
| `Phone number` | `call` |

Niyam:

- Label ka text bilkul wahi ho jo table me hai.
- Har label apne hi field se juda ho, taaki shabdon par click karte hi cursor us field me jaaye.
- Label purane shabdon ki jagah leta hai. Bold text hatega, aur `placeholder` bhi: teenon text page par ek-ek baar hi dikhte hain.
- Fields tayyar hain. Unki `id`, `name` aur order waise hi rehne do.

`style.css` tayyar hai aur badla nahi ja sakta.

Example: `Village` par tap karne se cursor doosre field me aata hai, aur us row ka rang badalta hai. Screen reader is field par "Village" bolta hai.
