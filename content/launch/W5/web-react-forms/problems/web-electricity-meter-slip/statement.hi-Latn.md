Meter reader ghar ghar jaata hai aur har slip phone par nikaalta hai. Ek unit ₹8 ki hai, aur har slip me ₹50 fixed hain. Page bana hua hai, par abhi hisaab nahi karta. **`meter-slip.jsx` me component `MeterSlip` ko chalao.** Baaki files fixed hain. Labels aur ids `units`, `amount` aur `note` waise hi rakho.

Shuru me dono fields khaali hain. Slip har key ke saath badalti hai. Units matlab present reading minus last reading.

| Fields | `#units` | `#amount` | `#note` |
|---|---|---|---|
| ek ya dono khaali | `–` | `–` | `Write both readings` |
| present, last se kam | `–` | `–` | `Present reading is below the last one` |
| baaki har haalat | `140` | `₹1170` | `Slip is ready` |

- **Khaali matlab 0 nahi.** Jo field khaali kiya jaaye wo khaali rehta hai, usme `0` nahi aata.
- **`0` ek asli reading hai.** Naya meter wahin se shuru hota hai. Dono readings barabar hon to `0` units ke `₹50` hote hain.
- Aage ke zeros se kuch nahi badalta: `0450` matlab 450.

Readings poore numbers hain. Dash `–` starter me hai, wahin se copy kar sakte ho.

**Example.** Last reading `4380`, present reading `4520`: `140` units, `₹1170`, `Slip is ready`.
