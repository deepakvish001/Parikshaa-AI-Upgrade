**`script.js` likho** taaki har error message sahi waqt par aaye.

Form `#gas-form` me `#mobile` aur `#pin`, neeche `#mobile-error` aur `#pin-error`. `data.js` ka `problemWith(field)` message deta hai, sahi ho to `""`.

**Message kab**

1. **Type karte waqt, message nahi hai:** kuch nahi aata, kitna bhi galat ho.
2. **Field chhodne par:** text galat ho to message. Khaali chhodi field ko naya message nahi.
3. **Message ke saath type karte waqt:** har key ke saath badle. `10 digits needed, you have 5` se `… you have 6`, aur sahi karne wali key par hat jaaye.
4. **Hatne ke baad** phir rule 1.

Message ho tab `aria-invalid="true"`, warna attribute nahi.

**Send** (button ya Enter) **saare** galat fields ke messages dikhaye (untouched bhi), pehle par focus, aur `#booked` khaali. Dono sahi hon to `#booked` `Cylinder booked`; page reload nahi, text rehta hai.

**Example.** Koi `98765` type karke PIN par jaata hai: `10 digits needed, you have 5`. Wapas aakar baaki type karta hai, aakhri digit par message gaya.
