**`playing-seven.jsx` poora karo**: kabaddi coach chunta hai ki kaun shuru karega. Rows khiskti hain, par baaki kuch nahi badalta. Baaki files fixed hain; `player-row.jsx` row ke saare buttons dikhata hai. Ids aur classes waise hi rakho.

- **Do groups.** Mat wale players pehle, phir bench, dono `squad` ke order me.
- **Board.** `#count`, `#roles` aur `#captain` hamesha abhi ka sach batate hain, shuru jaise shabdon me.
- **Mat par 7 ki jagah hai.** Bhari mat par **Send in** se koi nahi khiskta. `#message` poochhta hai `Who comes out for Iqbal?`, uska button **Cancel** banta hai, aur saare **Bring out** buttons **Swap out**.
- **Swap out** dono players ko badal deta hai. **Cancel**, ya kisi bhi button par Escape, sawaal khatam karta hai. Kisi aur ka **Send in** sawaal uska banata hai. Bina sawaal `#message` khaali hai.
- **Captain** mat ke player ko akela captain banata hai; captain par dabao to koi nahi. Bahar aane wala captain nahi rehta, lautne par bhi nahi. Tab `#captain` me `No captain` hai.
- **Focus** usi player ke button par rehta hai, row kahin jaaye.

**Example.** Dev ko Send in karo: `7 of 7 on the mat` aur `Raiders 3, Defenders 3, All-rounders 1`. Iqbal ko Send in, Arun ko Swap out: Iqbal Bhima aur Gopal ke beech hai, aur `Raiders 2, Defenders 3, All-rounders 2`.
