Exam centre me do desk hain aur dono ka layout ek hai. Candidate ka desk chalta hai: uske `candidate`, `seat` aur `onCall`, `Layout`, `Header` aur `Toolbar` se hote hue `CornerMenu` tak jaate hain. Superintendent dabao to inhi parts ke paas dikhane ko kuch nahi. **Beech ki chaar files `layout.jsx`, `header.jsx`, `toolbar.jsx`, `corner-menu.jsx` badlo, aur unke saath `candidate-desk.jsx`,** taaki dono desk chalen. Baaki files fixed hain.

- **`Layout` ko milta hai** `h2` ke liye `title`, toolbar ke liye `badge`, corner menu ke andar ke liye `menu`, aur body ke liye uske children. `superintendent-desk.jsx` ise abhi se aise hi use karta hai.
- **Candidate ka desk pehle jaisa dikhta hai:** Farida Khan's desk, class `badge` ke saath `Seat B-14`, aur menu me Paper of Farida Khan aur Call the invigilator.
- **Superintendent koi `badge` nahi deta,** isliye us class ka kuch bhi nahi hota.
- Beech ki chaaron files me `candidate` shabd kahin nahi hai.
- **Menu** shuru me band hai. Menu button use kholta aur band karta hai, `aria-expanded` `true` ya `false` ke saath. Andar kuch dabane par wo khula rehta hai, aur rough work jaisa likha tha waisa hi rehta hai.

**Example.** Menu aur Call the invigilator dabao: upar ki line kehti hai `Seat B-14 is calling`. Superintendent par jao, Menu aur Answer the call dabao: wo kehti hai `Nobody is calling`.
