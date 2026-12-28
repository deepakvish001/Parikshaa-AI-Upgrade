Pichhle saal ka form ek akshar type hone se pehle hi laal tha, aur logon ne use band kar diya. **`style.css` me har field ki haalat dikhao, par use hone ke baad hi.** HTML aur `camp.js` pakke hain.

Field **use hui** tab hai jab insaan ne use badal kar chhod diya, ya "Keep my time" daba diya.

| Field | Border | Neeche dikhne wala note |
|---|---|---|
| Abhi use nahi hui | `#9a8a9e` (diya hua) | koi nahi |
| Use hui aur galat | `#b3261e` | uska `.bad` note |
| Use hui aur sahi | `#1d7a45` | uska `.good` note, "Looks right" |

- Ye har `input` aur `select` ke liye hai.
- Dono notes har field ke baad hain; diya hua CSS unhe `display: none` se chhupata hai. Dono ek saath mat dikhao.
- Khaali **optional** field button ke baad bhi waisi hi rehti hai jaise use nahi hui. Bhar kar use hote hi wo baaki jaisi hai.
- Laal hui field value theek hone par green ho jaati hai.

**Example.** Name me "Rohan Das" aur age me 16 likho, phir button dabao. Name green hai, "Looks right" ke saath. Age laal hai, "Donors are 18 to 65 years old" ke saath. Email optional aur khaali hai, isliye grey rehti hai, bina note ke.
