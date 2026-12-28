Raat ki chaar buses ke apne-apne seat office hain, tez ya dheeme. **`script.js` poora karo** taaki page hamesha sirf us bus ki baat kare jo **sabse aakhir me** chuni gayi.

Read-only `seats.js` tumhe `askSeats(bus)` deta hai. Wo khaali seats ka promise lautata hai, jaise `["1D","6A"]`. List khaali bhi ho sakti hai.

**Bus chunne par** (har press phir se poochhta hai, usi bus ke liye bhi):

- Uske button par `aria-pressed="true"`, baaki sab par `"false"`. Focus usi par rehta hai.
- `#status` kehta hai `Asking the Pune bus…`, aur `#seats` khaali hai.
- Jawab aane par: `#status` kehta hai `Free seats to Pune: 4`, aur `#seats` me har seat ka ek `<li>`, diye hue kram me.
- **10 seconds me jawab nahi:** `#status` kehta hai `No answer from the Pune bus`, aur `#again` (Try again) dikhta hai. Baaki har samay wo chhupa rehta hai.

**Try again** chuni hui bus se ek baar aur poochhta hai. Button chala jaata hai, isliye focus us bus ke button par jaata hai.

**Purane sawaal chup rehte hain.** Naye press ke baad purane ka na jawab kuch badalta hai, na uske 10 seconds, usi bus ke liye bhi. "No answer" ke baad aane wala jawab bhi chhod diya jaata hai.

Button **4 seconds later** (`time.js`, read-only) page ki ghadi aage badhata hai.

**Example.** Pune dabao, phir turant Bhopal. Bhopal ki 3 seats dikhti hain. Pune ka jawab baad me aata hai, aur page ab bhi `Free seats to Bhopal: 3` kehta hai.
