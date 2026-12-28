Ek phone se Nashik wali night bus me zyada se zyada teen seats book ho sakti hain. **`script.js` likho** taaki passenger seats chun sake aur unhe wapas chhod bhi sake.

Page par baarah `.seat` buttons hain, `A1` se `C4`. Unme se teen bik chuki hain aur `disabled` hain; unhe mat chhedo. Ek seat `₹260` ki hai.

**Khaali seat par click**

- Seat chuni hui nahi hai to chun li jaati hai. Chuni hui hai to phir khaali ho jaati hai.
- Chuni hui seat par `aria-pressed="true"` hai, aur baaki har seat par `aria-pressed="false"`. `style.css` ke rang isi se chalte hain.

**`#summary` wali line**

- Koi seat nahi: `No seat picked`
- Ek seat: `1 seat: B3. Total ₹260`
- Zyada seats: `2 seats: A1, B3. Total ₹520`

Seats ke naam bus ke order me aate hain (`A1`, `A2`, … `C4`), clicks ke order me **nahi**.

**Seema**

- Teen seats chuni hon to chauthi par click se kuch nahi badalta: na koi seat, na summary. `#message` kehta hai `You can pick at most 3 seats`.
- Jaise hi koi click sach me seat chune ya chhode, `#message` phir khaali ho jaata hai.
- Ek seat chhodne ke baad doosri chuni ja sakti hai.

Ye keyboard se bhi chalna chahiye: buttons ye khud de dete hain, agar tum sahi event suno.
