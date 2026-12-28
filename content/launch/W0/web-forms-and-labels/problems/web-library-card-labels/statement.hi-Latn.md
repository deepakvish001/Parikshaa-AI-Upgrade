Neem Tree Library gaon ke har reader ka card banati hai. Form dikhne me theek hai, par `Full name` par tap karo: kuch nahi hota. Wo sirf bold text hai, aur teesre field me to bas ek halka sa hint hai jo likhte hi gayab ho jaata hai.

**`index.html` me teenon fields ko unka apna `<label>` do.**

| Label ka text | Field ki `id` |
|---|---|
| `Full name` | `reader` |
| `Village` | `home` |
| `Phone number` | `call` |

Niyam:

- Label ka text bilkul wahi ho jo table me hai.
- Har label apne hi field se juda ho, taaki shabdon par click karte hi cursor us field me pahunch jaaye.
- Label purane shabdon ki jagah leta hai. Bold text hatega, aur `placeholder` bhi: teenon text page par ek-ek baar hi dikhte hain.
- Fields taiyaar hain. Unki `id`, `name` aur order waise hi rehne do.

`style.css` taiyaar hai aur use badla nahi ja sakta.

Example: ek reader `Village` par tap karta hai. Cursor doosre field me blink karne lagta hai, aur us row ka rang badal jaata hai. Screen reader jab is field par aata hai to "Village" bolta hai, isliye reader ko pata hota hai ki kya likhna hai.
