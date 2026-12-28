Tilak Lane Carrom Club apni shaam is page par rakhta hai. Page lagbhag chalta hai, par club ki chaar shikayatein hain. **`club-table.tsx` ko, aur zaroorat ho to `board-row.tsx` ko, theek karo jab tak chaaron door na ho jaayen aur baaki sab waisa hi rahe.** Baaki files fixed hain. Har text, label, class aur id waisa hi rakho.

**Club kya kehta hai**

1. "Maine ek note likha. Doosra board hataya gaya, aur mera note galat jodi ke paas aa gaya."
2. "Keys `+` aur `-` galat board par jaati hain aur points bhool jaati hain. Buttons theek hain."
3. "Most points first ke baad As entered se hamara order wapas nahi aata."
4. "Club office kehta hai ki hamara page poochhna band hi nahi karta."

**Kaisa hona chahiye**

- Note hamesha apni jodi ke saath rehta hai.
- `+` ya `-` ka har press chune hue board ko ek point zyada ya kam deta hai, 0 se neeche kabhi nahi. Note ke field me ye keys koi points nahi badalti.
- Most points first badalte points ke saath chalta hai. Barabar wale boards entered order me rehte hain.
- Take away focus ko heading Boards tonight par le jaata hai. Chuna hua board hi hat jaaye to koi chuna nahi rehta, aur keys kuch nahi karti.
- Office se khulne par ek baar poochha jaata hai, aur ek baar har baar jab din badalta hai. Dikhne wali fee hamesha chune hue din ki hoti hai.

Type error ke saath Submit pass nahi hota.

**Example.** Imran and Lata ko chuno, jinke 7 hain, aur `+` teen baar dabao: unke 10 ho jaate hain, Farida and Joy ke 12 hi rehte hain. Aakhri line kehti hai `Asked the club office: 1 time`.
