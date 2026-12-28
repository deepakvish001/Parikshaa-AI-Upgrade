Meena din bhar daam badalti hai, kabhi angoothe se, kabhi keyboard se. **`price-tag.jsx` me component `PriceTag` likho.** Baaki files fixed hain. Tag ko `name`, `price` aur `onSave` milte hain.

- **Band** tag ek button hai jisme naam aur daam hai: `Tomatoes ₹40`. Dabane par wo khulta hai.
- **Khule** tag me ek field hai jiska label `New price of Tomatoes` hai, daam usme bhara hua aur caret field me, aur ek button **Cancel**.
- **Enter** save karta hai, aur **field chhodna** bhi, Tab se ya kahin aur dabane se. Tab agle tag par jaata hai, Cancel ko chhod kar.
- **Escape** aur **Cancel** bina save kiye tag band karte hain.
- Save karne ke liye `onSave` ko ek baar chalao, naye daam ke saath, number me. Daam na badla ho to bas tag band karo.
- Enter, Escape ya Cancel ke baad focus phir tag ke button par hai.
- 1 se 999 tak ke poore numbers chalte hain. Baaki sab **mana** hai: kuch save nahi hota, field likhe hue ke saath khula rehta hai, aur tag kehta hai `Only whole rupees, 1 to 999`.

Har tag apna kaam khud karta hai. `style.css` me classes `price` aur `refused` taiyaar hain.

**Example.** `Tomatoes ₹40` dabao, `99` likho, Escape dabao: `Tomatoes ₹40`. `Onions ₹30` dabao, `35` likho, Tab dabao: `Onions ₹35`, aur tags ke neeche `Prices saved: 1`.
