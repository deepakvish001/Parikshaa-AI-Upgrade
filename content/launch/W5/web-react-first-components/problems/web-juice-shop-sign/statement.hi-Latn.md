Anand Juice Corner ka naya lakdi ka board aaya hai. Neeche ki chhoti patti par dukaan khulne ka samay likha ja chuka hai, par upar ka bada board abhi khaali hai. **`board.jsx` me component `ShopSign` bade board par jo dikhata hai, wo likho.** Baaki files fixed hain.

React ke baare me yahan bas itna jaanna hai:

- Component ek function hai jo page ka ek hissa wapas deta hai.
- Uske `return` ke baad ke tags ko JSX kehte hain, aur wo HTML jaise dikhte hain.
- `main.jsx` dono components ko page par lagata hai. Wo di hui hai, use padhna zaroori nahi.

Usi file me `OpeningHours` poora bana hua hai. Dekho ki uske tags `<section>` ke andar kaise likhe hain, aur use waise hi rehne do.

Ab `ShopSign` ke `<section className="sign">` ke andar teen tags likho, isi kram me. Har tag band karo, jaise HTML me.

1. Ek `<h1>`: `Anand Juice Corner`
2. Ek `<p>`: `Sugarcane juice, ₹30 a glass`
3. Ek aur `<p>`: `Mosambi juice, ₹50 a glass`

**Example.** `OpeningHours` `<p>8 am to 9 pm</p>` return karta hai, isliye chhoti patti par 8 am to 9 pm likha hai. Isi tarah tumhare `<h1>` se bade board par Anand Juice Corner likha aayega.
