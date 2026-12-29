**`script.js` likho** taaki rate page zaroorat par hi server ko call kare.

Read-only `server.js` `askRates(text)` deta hai, jo ek call karta hai (parchi par `Asked for: onion` jaisi line aur table bharta hai), aur `clearRates()`, jo table khaali karta hai aur call nahi. Field ka text bahar ke spaces bina.

**`#veg` me type karte waqt:**

- **2 seconds** tak kuch type na ho to poochho: ek baar, tab wale text se.
- Field khaali ya sirf spaces ho to turant `clearRates()`, koi call nahi. Pending sawaal chhod do.

**`#refresh` button:**

- Field ke text se **turant** poochhe. Typing wala pending sawaal chhod de.
- Refresh ki call ke baad **10 seconds** tak presses kuch na karein. Baad ke liye rakhe nahi, 10 seconds lambe bhi nahi.
- Khaali field par kuch nahi.

**4 seconds later** button (`time.js`, read-only) ghadi aage badhata hai.

**Example.** `onion` bina ruke type: 2 seconds baad parchi par ek line `Asked for: onion`. Phir **Refresh** ke teen tez press: ek hi aur line.
