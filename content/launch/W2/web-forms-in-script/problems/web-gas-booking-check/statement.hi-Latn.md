Annapurna Gas Agency ka purana form pehle hi digit par "galat number" chilla deta tha. **`script.js` likho** taaki har message tameez wale waqt par aaye.

Form `#gas-form` me fields `#mobile` aur `#pin` hain, aur unke neeche `#mobile-error` aur `#pin-error`. `data.js` ka `problemWith(field)` message deta hai, ya field sahi ho to `""`.

**Field apna message kab dikhata hai**

1. **Type karte waqt, jab message nahi hai:** kuch nahi aata, kitna bhi galat ho.
2. **Field chhodne par:** text galat ho to message aata hai. Khaali chhode field ko naya message nahi milta.
3. **Type karte waqt, jab message hai:** wo har key ke saath badalta hai. `10 digits needed, you have 5` ban jaata hai `… you have 6`, aur field sahi karne wali key par hat jaata hai.
4. **Hat jaane ke baad** phir rule 1 chalta hai: naya message field chhodne ya form bhejne tak rukta hai.

Message rehne tak field par `aria-invalid="true"` hai, warna ye attribute nahi.

**Bhejna** (button ya Enter se) **saare** galat fields ke messages dikhata hai, anchhue fields ke bhi, focus pehle galat par rakhta hai aur `#booked` khaali karta hai. Dono sahi hon to `#booked` kehta hai `Cylinder booked`; page dobara load nahi hota, aur fields ka text rehta hai.

**Example.** Koi `98765` type karke PIN code par jaata hai: `10 digits needed, you have 5`. Wo wapas aakar baaki type karta hai, aur aakhri digit par message hat jaata hai.
