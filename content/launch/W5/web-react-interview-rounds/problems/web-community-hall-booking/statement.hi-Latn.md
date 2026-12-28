Shanti Nagar ka hall steps me book hota hai, aur kaun se steps aayenge ye answers par depend karta hai. **`booking.tsx` aur `rules.ts` me ye booking likho.** Baaki sab fixed hai: `hall.ts` me steps hain, unke fields, prices aur error texts ke saath, `step-field.tsx` ek field dikhata hai.

**Raasta**

| Step | Kab aata hai |
|---|---|
| The event | hamesha |
| The guests | Wedding ke liye |
| The kitchen | Wedding ke liye, jab Cooking `In the hall` ho |
| The meeting | Meeting ke liye |
| The game | Sports ke liye |
| Day and time, Your name, Look over | hamesha |

- `#step` kehta hai `Step 1 of 4` aur answers ke saath turant badalta hai: Wedding chuno aur wo kehta hai `Step 1 of 5`.
- Next aur Back raaste par ek step chalte hain. Text field me Enter, Next ka kaam karta hai. Pehle step par Back nahi hota.
- Koi answer nahi hai ya galat hai to Next wahin rukta hai: aisa har field apna error dikhata hai aur pehle wale par focus jaata hai. Answer badalte hi uska error chala jaata hai. Step hamesha bina errors ke khulta hai.
- Jab bhi doosra step khulta hai, uske `h2` par focus jaata hai.
- Aage-peeche jaane se koi answer nahi khota, us step ka bhi nahi jo ab raaste par nahi hai.

**Look over**

- `#answers` me raaste ke har answer ka ek `li` hai, order me: `Guests: 120` aur `Change Guests` naam ka button.
- `#price` raaste par jo hai use jodta hai, choice ka `price` aur number ka `each` guna: `Price: ₹9,500`.
- Change us answer ka step kholta hai. Tab se Look over tak, Next raaste ke us pehle step par jaata hai jisme ab bhi koi answer nahi hai ya galat hai. Aisa koi step nahi to seedhe Look over par.
- Book the hall `h2` `Booked` dikhata hai, focus ke saath, aur `#slip` me `Wedding, Sunday, Evening: ₹9,500`. New booking pehla step kholta hai, aur koi answer bhara nahi hota.

Type error ke saath Submit pass nahi hota.

**Example.** Wedding, 120 guests, Cooking `In the hall`, 2 gas cylinders, Sunday, Evening: Look over `Step 6 of 6` hai, aur ₹6,000 + ₹1,000 + ₹1,800 + ₹700 se `Price: ₹9,500` banta hai.
