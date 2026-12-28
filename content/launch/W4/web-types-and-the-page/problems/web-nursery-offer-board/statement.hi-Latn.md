Hariyali Nursery me har paudhe ka ek card hai, aur gate par ek board jo har card ko ek line me dohraata hai. Board pehle paudhe ke baad ruk jaata hai. **`board.ts` me function `boardLine` likho**: wo ek card leta hai aur uski line deta hai. Baaki files fixed hain.

Har card me `.name` aur `.price` hai. Kai cards me purana daam (`.old`) nahi hai, ya badge (`.offer`) nahi hai, ya dono nahi.

| Card me hai | Line |
|---|---|
| chaaron hisse | `Hibiscus ₹90, was ₹120 (Monsoon offer)` |
| badge nahi | `Rose ₹150, was ₹180` |
| purana daam nahi | `Jasmine ₹70 (New)` |
| sirf naam aur daam | `Marigold ₹25` |

- Badge ho sakta hai par uske andar koi text na ho. Use bina badge ke gino: brackets nahi.
- Shabd aur daam waise hi likho jaise card par hain.

**Types sahi baithne chahiye.** Jo file milti hai usme type errors hain: har ek wo jagah hai jahan page ruk sakta hai. Jab tak ek bhi hai, Submit pass nahi hota. Unhe chup mat karao: `any` nahi, `as` nahi, `@ts-` comment nahi, aur value ke baad `!` nahi.

**Example.** Shelf **Flowers** par board me chaar lines hain, `Hibiscus ₹90, was ₹120 (Monsoon offer)` se `Marigold ₹25` tak.
