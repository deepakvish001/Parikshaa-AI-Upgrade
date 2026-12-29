**`script.js` likho** taaki page har dost ke liye poore rupaye nikaale, type karte karte hi.

Page par number fields `#bill` (Bill in rupees), `#friends`, aur lines `#share`, `#extra`.

**Dono me 1 ya zyada poora number ho:**

- Har dost bill ko doston se divide karke, agle poore rupaye tak **round up** karke deta hai. `#share` `Each pays ₹34` (tumhare number se).
- Aaya paisa bill se zyada ho sakta hai. Tab `#extra` `₹2 goes to the tip jar`. Theek bill jitna ho to `#extra` `Nothing is left over`.

**Warna** (field khaali, `0`, negative, ya `2.5` jaisa):

- `#share` `Enter the bill and the number of friends`, `#extra` khaali.

Dono lines **har key** par badlein, bina button aur field chhode. Koi ₹33.33 nahi bhejna chahta.

**Example.** Bill `100`, friends `3`: har ek ₹34, kul ₹102 hua, to ₹2 tip jar me.
