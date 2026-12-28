Town Library me reader card number type karta hai aur dekhta hai ki aaj uske liye kaunsi seat book hai. **`finder.ts` me function `seatText` likho**. Use field ka text milta hai aur wo page ke liye jawab deta hai. Baaki files fixed hain; bookings `bookings.ts` me hain.

| Type kiya | Jawab |
|---|---|
| `4021`, jis card par seat hai | `Nida Khan: floor 2, seat 14` |
| `9999`, jis card par nahi hai | `No seat booked on card 9999` |
| kuch nahi, ya sirf spaces | `Type a card number` |

- Number ke aage-peeche ke spaces nahi gine jaate, aur koi jawab unhe nahi dikhata.
- Floor `0` ground floor hai aur seat `0` darwaze ke paas wali. Dono asli hain: `Sunita Oraon: floor 1, seat 0`.

**Types sahi baithne chahiye.** Jo file milti hai usme search ko kuch na mile to page error ke saath ruk jaata hai, aur TypeScript iski chetavni deta hai. Jab tak type error hai, Submit pass nahi hota. Use chhupao mat: `finder.ts` me na `any`, na `as`, na `@ts-` comment, aur kisi value ke baad `!` nahi.

**Example.** `4033` type karke **Find my seat** dabao: `Rohan Iyer: floor 1, seat 7`. Phir `9999` try karo: `No seat booked on card 9999`.
