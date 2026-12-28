Dost chai peete hain, ek paisa deta hai, aur baaki apna hissa UPI se bhejte hain. Koi ₹33.33 nahi bhejna chahta. **`script.js` likho** taaki page har ek ke liye poore rupaye nikaale, type karte-karte hi.

Page par do number fields hain, `#bill` (Bill in rupees) aur `#friends` (Friends), aur jawab ki do lines, `#share` aur `#extra`.

**Jab dono fields me 1 ya usse bada poora number ho:**

- Har dost bill ko doston ki ginti se divide karke deta hai, agle poore rupaye tak **round up** karke. `#share` kehta hai `Each pays ₹34` (aapke number ke saath).
- Jo paisa aaya wo bill se zyada ho sakta hai. Zyada ho to `#extra` kehta hai `₹2 goes to the tip jar`. Bilkul bill jitna ho to `#extra` kehta hai `Nothing is left over`.

**Baaki har haalat me** (koi field khaali hai, `0` hai, negative hai, ya `2.5` jaisa poora number nahi hai):

- `#share` kehta hai `Enter the bill and the number of friends`, aur `#extra` khaali hai.

Dono lines **har key** ke saath badalti hain, bina kisi button ke aur field chhode bina. Kisi bhi field me har badlaav ke baad wo phir sahi hoti hain.

**Example.** Bill `100`, friends `3`: har ek ₹34 deta hai, kul ₹102 hua, isliye ₹2 tip jar me jaate hain.
