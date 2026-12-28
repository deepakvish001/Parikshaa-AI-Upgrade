Students un dino par tick karte hain jab wo mess me nahi khaate. Par phones me kuch bhi mil jaata hai: pichhle saal ka text, ya aadha text. **`script.js` me `openDays()` aur tick karna likho**, taaki page hamesha khule.

Din `mess-off` key ke neeche JSON list me save hote hain, har din ek baar aur hafte ke kram me: `["mon","thu"]`.

**`openDays()` saved text padhta hai:**

- JSON list: jaane hue din gine jaate hain (`mon` se `sun`); baaki sab hat jaata hai.
- Pichhle saal ka roop, comma wale din (`mon,thu`): wo bhi gine jaate hain.
- Baaki sab (kuch save nahi, toota text, JSON jo list nahi): koi din off nahi.

Phir wo sirf unhi boxes par tick karta hai, `#summary` likhta hai, jaise `Days off: 2 · Back: ₹180` (ek din ke ₹90, warna `0` aur `₹0`), aur saaf list save karta hai, warna `[]`. **Tick ya untick karne par** bhi summary badalti hai aur save hota hai.

Read-only phone buttons kisi phone ka text storage me rakhkar `openDays()` bulate hain. Studio ke preview me saved cheezein page dobara khulne tak hi rehti hain. Submit sach me "More phones" se jaakar lautta hai.

**Example.** "Last year's phone" me `mon,thu` hai: Mon aur Thu par tick, summary `Days off: 2 · Back: ₹180`, aur ab phone me `["mon","thu"]` hai.
