Second-hand bazaar me ek hi part, `Shelf`, har shelf ka kaam karta hai. Cheez kaisi dikhegi ye page, `market.jsx`, batata hai: kitaabein cards hain, cycles rows. Abhi sab kuch pack pada hai. **`shelf.jsx` me `Shelf` likho.** Baaki files fixed hain.

- **Page deta hai** search field ke liye `label`, `items` (har ek ki apni `id` hai), `textOf(item)`, yaani wo text jisme dhoondhna hai, aur children me ek function.
- **Jo bhi cheez dikhti hai, uske liye** `Shelf` `children(item, { chosen, choose })` call karta hai aur jawab ko class `shelf-list` wale `ul` ke ek `li` me rakhta hai.
- **`chosen`** `true` ya `false` hai. **`choose`** ko kiske saath call kiya, isse fark nahi padta. Wo pichhli cheez ki jagah is cheez ko chunta hai, ya choice hata deta hai agar yahi chuni hui hai.
- **Search** likhte-likhte wo cheezein dikhata hai jinke text me likha hua hai, `items` ke order me. Capital letters aur dono siron ke spaces nahi ginte.
- **Kuch na mile:** list ki jagah `Nothing found`, class `nothing` ke saath.
- **Search ke baad** choice usi cheez ki rehti hai, chahe wo beech me nazar se hat gayi ho. Khula seller apni hi kitaab ke saath rehta hai.
- Har shelf apne aap dhoondhti aur chunti hai.

**Example.** Search books me `narayan` likho: Malgudi Days aur The Guide bachti hain, aur saari 3 cycles wahin rehti hain.
