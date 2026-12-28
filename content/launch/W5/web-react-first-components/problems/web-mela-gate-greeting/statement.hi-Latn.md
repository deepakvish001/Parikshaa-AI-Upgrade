Phoolpur ke mele me do gate hain. Kisi ne unke liye `gates.jsx` me ek swagat likha hai, aur East gate par use lagaya bhi hai. Phir bhi wo kisi ko dikhta nahi: gate ke naam ke neeche khaali jagah hai. **`gates.jsx` me swagat ko East gate par dikhao, phir use West gate par bhi lagao.** Baaki files fixed hain.

Component ko tag ki tarah istemal karte hain: function `Card` jo return karta hai, `<Card />` use page par laga deta hai. `/` tag ko wahin band kar deta hai, kyunki uske andar kuch nahi hai.

Naam ka ek hi niyam hai: **wo bade akshar se shuru hota hai**, function me bhi aur tag me bhi. Jis tag ka pehla akshar chhota ho, use HTML ka tag maana jaata hai, jaise `<p>`. HTML me `greeting` naam ka koi tag nahi, isliye browser uske liye kuch nahi dikhata.

Kaam poora hone par har gate me teen cheezein hain, upar se neeche:

1. uska naam, `East gate` ya `West gate`
2. swagat, `Welcome to the mela!`
3. raasta batane wali line, jaisi abhi hai

**Example.** West gate par `Welcome to the mela!`, `West gate` aur `This way to the bangles, the toys and the parking` ke beech me hai.
