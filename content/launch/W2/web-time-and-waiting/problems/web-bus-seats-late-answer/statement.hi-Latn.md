**`script.js` poora karo** taaki page sirf **aakhri** chuni bus ki baat kare.

Read-only `seats.js` `askSeats(bus)` deta hai: free seats ka promise, jaise `["1D","6A"]`. List khaali bhi ho sakti hai.

**Bus chunne par** (har press dobara poochhta hai, usi bus ka bhi):

- Uske button par `aria-pressed="true"`, baaki `"false"`. Focus usi par.
- `#status` `Asking the Pune bus…`, `#seats` khaali.
- Jawab par: `#status` `Free seats to Pune: 4`, `#seats` me har seat ka `<li>`, order me.
- **10 seconds me jawab nahi:** `#status` `No answer from the Pune bus`, aur `#again` (Try again) dikhe. Baaki samay chhupa.

**Try again** chuni bus se ek baar aur. Button chala jaata hai, to focus us bus ke button par.

**Purane sawaal chup.** Naye press ke baad purane ka jawab ya 10 seconds kuch na badlein, usi bus ka bhi. "No answer" ke baad aaya jawab bhi ignore.

**4 seconds later** button (`time.js`, read-only) page ki ghadi aage badhata hai.

**Example.** Pune, phir turant Bhopal. Bhopal ki 3 seats dikhti hain. Pune ka jawab baad me aata hai, page `Free seats to Bhopal: 3` hi kehta hai.
