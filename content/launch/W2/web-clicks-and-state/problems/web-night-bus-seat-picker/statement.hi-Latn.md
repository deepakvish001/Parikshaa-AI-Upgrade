**`script.js` likho** taaki passenger seats chune aur chhode, zyada se zyada teen.

Page par baarah `.seat` buttons, `A1` se `C4`. Teen bik chuki aur `disabled`; unhe chhodo. Seat `₹260` ki.

**Khaali seat par click** use chunta hai; chuni seat par click chhodta hai. Chuni seat par `aria-pressed="true"`, baaki sab par `aria-pressed="false"`; `style.css` isi se rang deta hai.

**`#summary` line**

- Koi nahi: `No seat picked`
- Ek: `1 seat: B3. Total ₹260`
- Zyada: `2 seats: A1, B3. Total ₹520`

Seats bus order me (`A1`, `A2`, … `C4`), click order me **nahi**.

**Limit**

- Teen chuni hon to chauthi par click se na seat badle, na summary. `#message` `You can pick at most 3 seats`.
- Jaise hi koi click seat chune ya chhode, `#message` khaali.
- Ek chhodne ke baad doosri chuni ja sakti hai.

Keyboard se bhi chale: sahi event suno to buttons khud dete hain. (Bus Nashik jaati hai.)
