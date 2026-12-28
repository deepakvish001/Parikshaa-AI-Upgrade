Gaon ke mele mein stall ek web page se book hote hain. Form bhejne par browser saare jawab ek line ke text mein pack karta hai, jaise `stall=12&item=toys`. Mele ka office unhe wapas padhna chahta hai.

Text aise padha jaata hai:

1. Pieces ke beech mein `&` hota hai. Khaali piece chhod diya jaata hai.
2. Har piece mein **pehla** `=` name ko khatam karta hai, aur uske baad ka sab kuch value hai. Bina `=` wala piece ek name hai jiski value khaali hai. Name bhi khaali ho sakta hai.
3. Phir name aur value ko alag alag decode karte hain. `+` ka matlab space hai. `%` ke baad do hex digits (`0-9`, `a-f`, `A-F`) hon to wo us number ka ek byte hai. Baaki har character jaisa hai waisa hi rehta hai, aur wo `%` bhi jiske baad do hex digits nahi hain. Jo nikla, use dobara decode nahi karte.
4. Saare bytes milkar UTF-8 text hain, jisme ek character kai bytes le sakta hai: `%E2%82%B9` matlab `₹`.

**`valuesOf(text, names)` likho.** `text` packed line hai aur `names` names ka array hai, jo pehle se saade roop mein hain. Ek array return karo jisme `names` ke har name ke liye, usi kram mein, ek entry ho: us name ki **saari** decoded values ka array, text wale kram mein. Name kabhi na aaye to uska array khaali hai. Names bilkul same hone chahiye, isliye `Item` aur `item` alag hain.

Function ke aas paas ka program input padhta hai aur print karta hai.
