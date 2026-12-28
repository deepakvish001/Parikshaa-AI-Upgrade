Phaltan bus depot par clerk buses ke board ke paas baithkar announcement likhta hai. Page chalta hai, par har letter par board ki saari 12 rows phir se draw hoti hain. Upar ki patti unhe ginti hai: jo row draw hoti hai wo `Rows drawn` me ek jodti hai. **`depot.tsx` badlo taaki announcement likhne se koi row draw na ho.** Baaki files fixed hain.

- **Likhte waqt** preview aur bache hue letters har letter ke saath badalte hain, aur `Rows drawn` waisa hi rehta hai. **Late buses only** on ho tab bhi.
- **Read out** bhi koi row draw nahi karta.
- **Late buses only** pehle jaisa chalta hai: board aur `#showing` turant uske hisaab se badalte hain. Jo tumne likha hai wo rehta hai.

Baaki sab abhi jaisa hi chalta hai:

- `#left` 80 se neeche ginta hai, aur `#preview` words dikhata hai. Words na hon to wahan `Your words appear here` likha hai.
- **Read out** words ko `#last` me rakhta hai, kinaare ke spaces ke bina, field khaali karta hai aur focus wapas usi me le jaata hai. Sirf spaces hon to wo kuch nahi karta.

Texts, labels, classes aur ids waise hi rakho. `depot.tsx` me tum aur components likh sakte ho. Type error ke saath Submit pass nahi hota.

**Example.** **Count from here** dabao aur `Bus to Wai is here` likho. Preview use dikhata hai, `#left` kehta hai `62 letters left`, aur patti par ab bhi `Rows drawn: 0` hai.
