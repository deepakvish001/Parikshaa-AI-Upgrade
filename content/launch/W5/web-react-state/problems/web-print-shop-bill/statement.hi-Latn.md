Students Gupta print shop par line me khade hokar poochhte hain ki notes ka kitna lagega. Form bana hua hai, par jawab nahi deta. **`print-bill.jsx` me component `PrintBill` ko chalao.** Baaki files fixed hain. Labels, classes aur id `total` waise hi rakho.

Line `#total` hamesha form me jo hai usse milti hai:

- Sheets matlab pages guna copies. Black sheet ₹2 ki hai, colour sheet ₹10 ki.
- **Spiral binding** order me ₹30 jodta hai. **50 sheets** ya usse zyada par wo free hai.
- Text me sheets ki ginti aur daam hai: `24 sheets, ₹48`. Ek sheet ho to `1 sheet, ₹2`.
- Pages ya Copies khaali ho, ya 1 se shuru hone wala poora number na ho, to likha aata hai `Enter pages and copies`.

Line har key aur har tick ke saath badalti hai, pehle chahe jo ho.

**New order** form ko shuruaat jaisa kar deta hai: Pages khaali, Copies `1`, dono boxes bina tick.

**Example.** 12 pages, 2 copies: `24 sheets, ₹48`. Phir Spiral binding tick karo: `24 sheets, ₹78`.
