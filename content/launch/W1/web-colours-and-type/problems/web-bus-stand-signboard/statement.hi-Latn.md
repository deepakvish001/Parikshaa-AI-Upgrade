Wai ke bus stand par naya board lag raha hai. Office me naam aam tareeke se type hote hain, `Satara` ya `Kolhapur`, aur doosre pages unhe waise hi use karte hain. Painter ko road sign wale letters chahiye: capital, aur door-door. **`style.css` me board ke letters ko unki shakal do.** HTML aur `page.css` pakke hain, isliye type kiye hue naam waise hi rehte hain.

| Hissa | Case | Letters ke beech jagah |
|---|---|---|
| `.stand`, bus stand ka naam | saare capital | `6px` |
| `.place`, bus kahan jaati hai | saare capital | `3px` |
| `.via`, uske neeche ki chhoti line | jaisa type kiya | `normal` |

- Teenon fonts ki yahi list use karte hain, isi order me: Highway Gothic, Arial Narrow, Arial, aur aakhir me bina serif wala koi bhi font, `sans-serif`. Browser wo pehla font leta hai jo computer me hai.
- Jis font ke naam me space hai use quotes me likho. `sans-serif` bina quotes ke likha jaata hai.
- HTML me `.via`, `.place` ke andar hai.
- Samay aur pass wali line, `.time` aur `.desk`, waise hi rehte hain.

Example: pehli row me chaude capitals me SATARA dikhta hai. Uske neeche "Pachwad se hokar" aam letters aur aam jagah ke saath hai, aur right me 06:15 pehle jaisa.
