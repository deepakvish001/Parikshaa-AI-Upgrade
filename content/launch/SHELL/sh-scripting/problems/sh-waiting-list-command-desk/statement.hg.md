Station desk har train ki ek waiting list rakhta hai. Har command line commas par tod kar tumhare function ko arguments ke roop mein di jaati hai: `handle command train name name ...`. Naam mein spaces ho sakte hain.

**Bash function `handle` aur function `report` likho** (jo arrays chahiye unke saath).

- `book`: har naam ko diye order mein train ki list ke end mein jodo. Jo naam us train ki list mein pehle se hai wo chhod do. Phir `train size` print karo.
- `cancel`: har naam ko us train ki list se hatao; jo list mein nahi wo chhod do. Phir `train size` print karo.
- `show` (bina naam): train ke naam list ke order mein commas se jodkar print karo, ya `EMPTY`.

Cancel hua naam dobara book ho to end mein jaata hai. Ek naam kai trains par ho sakta hai.

Saari commands ke baad script `report` call karti hai. Wo har us train ke liye `train size` print karta hai jo kisi `book` command mein aayi thi, uski pehli `book` ke order mein, chahe list ab khaali ho.
