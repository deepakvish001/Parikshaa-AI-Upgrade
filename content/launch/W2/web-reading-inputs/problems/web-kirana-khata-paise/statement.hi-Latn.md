**`script.js` likho** taaki khate ka total aur balance har key par, aakhri paise tak sahi, chalein.

Page par `#sugar`, `#tea` (Tea leaves), `#soap`, phir `#paid` (Paid now), aur `#total`, `#balance`.

**Amount:** ek ya zyada digits, aur dot ke baad max do digits: `45`, `12.5` (12 rupaye 50 paise), `12.50`. `12.` theek, abhi type ho raha. Khaali 0. Baaki galat: `12abc`, `1.005`, `-5`, `1,200`.

**Chaaron sahi hon**

- `#total` teen cheezon ka jod, hamesha do paise digits: `₹88.25`, `₹0.05`.
- `#balance` `₹8.25 left to pay`, `₹11.75 to give back` ya `Nothing left to pay`.

**Koi galat ho**

- Uska `aria-invalid` `true`; baaki sab `false`.
- `#total` `Check the marked amount`, `#balance` khaali.

**Example.** Sugar `45`, tea `12.5`, soap `30.75`: total `₹88.25`. `100` diye: `#balance` me `₹11.75 to give back`.
