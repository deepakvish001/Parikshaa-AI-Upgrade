Kisaan is page par aaj ke rates dekhte hain, aur mandi apne server ki har call ke paise deti hai. **`script.js` likho** taaki page tabhi poochhe jab uski koi wajah ho.

Read-only `server.js` tumhe do functions deta hai. `askRates(text)` ek call karta hai: parchi par `Asked for: onion` jaisi line likhta hai aur table bharta hai. `clearRates()` table khaali karta hai aur wo call nahi hai. Field ka text hamesha dono siron ke spaces hata kar use karo.

**Jab koi `#veg` me type kare:**

- Page tab poochhta hai jab **1 second** tak kuch type na hua ho: ek baar, us text ke saath jo tab field me hai.
- Field khaali ho jaaye, ya usme sirf spaces hon, to turant `clearRates()` bulao aur kuch mat poochho. Jo sawaal abhi intezaar me tha wo chhod diya jaata hai.

**Button Refresh** (`#refresh`):

- Wo field ke text ke saath **turant** poochhta hai. Typing ki wajah se jo sawaal intezaar me tha wo chhod diya jaata hai, isliye ek call hoti hai, do nahi.
- Refresh ki call ke baad **2 seconds** tak aur presses kuch nahi karte. Wo baad ke liye rakhe nahi jaate, aur 2 seconds ko lamba bhi nahi karte.
- Khaali field par wo kuch nahi karta.

**Example.** Koi bina ruke `onion` type karta hai: ek second baad parchi par ek line aati hai, `Asked for: onion`. Phir **Refresh** ke teen jaldi-jaldi presses ek hi line aur jodte hain.
