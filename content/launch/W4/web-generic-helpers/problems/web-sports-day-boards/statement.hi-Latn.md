Sports day par gate par do boards lagte hain: kabaddi me sabse zyada points kiske, aur kaunse stall ne sabse zyada rupaye ki bikri ki. Dono ke liye ek hi function hai. **`leaders.ts` me `leaders` likho.** Baaki files fixed hain; `main.ts` padho ki use kaise bulaya jaata hai.

`leaders(items, score, places)` aage wale items deta hai, sabse bada score pehle:

- `score` ek item ka number deta hai. Jiska score `0` hai wo kabhi board par nahi aata.
- Barabar score wale usi order me rehte hain jo `items` me hai.
- `places` batata hai ki kitne dene hain. Agar auron ka bhi **aakhri wale jitna hi score** hai, to wo bhi aate hain: barabari se kisi ki jagah nahi jaati.
- Items places se kam hon to jitno ka score hai, sab do.

**Types sahi baithne chahiye.** `main.ts` raiders deta hai aur jo wapas aata hai usse `raider.points` padhta hai, phir stalls ke saath bhi yahi karta hai. To jo type andar gaya wahi bahar aata hai. Type error ke saath Submit pass nahi hota. `leaders.ts` me `any` ya `as` mat lagao.

`items` `readonly` hai: use waisa hi rehne do. Boards ke neeche wali line raiders ko unke apne order me dikhati hai.

**Example.** 2 places par: `Lakshmi, 12 points`, `Gurpreet, 9 points`. 3 places par Suraj aur Anita dono ke 7 hain, isliye chaar raiders aate hain. Stalls me teen ki bikri ₹1000 hai, isliye 2 places par chaaron dikhte hain.
