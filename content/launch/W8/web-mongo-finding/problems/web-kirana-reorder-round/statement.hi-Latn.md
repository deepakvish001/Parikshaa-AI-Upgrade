Somvaar ko Imran kuch paise aur ek list lekar thok bazaar jaata hai: Sharma Kirana Store me kya khatam ho raha hai. `products` ka har item khud batata hai ki use kab khareedna hai:

```json
{ "name": "Maggi 70 g", "stock": 3, "reorderAt": 12, "packPaise": 33600 }
```

**`reorder.js` poora karo**, taaki `node reorder.js 2000` print kare ki wo 2000 rupaye me kya khareedta hai. `packPaise` ek naye pack ka daam hai, paise me.

- Item list me tab hai jab uska `stock` **uske apne** `reorderAt` **ke barabar ya usse kam** ho.
- Jis item me `stock` nahi, uski ginti abhi hui nahi, aur jisme `reorderAt` nahi, wo dobara kabhi nahi khareeda jaata. Dono list me nahi hain.
- Sabse khaali shelf pehle: sabse kam `stock` pehle, aur barabar `stock` ho to `name` se, A se Z.
- Jab tak paise hain, wo har ek ka ek pack leta hai. Jo **pehla** pack bache hue paison se mehnga ho, wahin wo ruk kar ghar chala jaata hai, chahe baad wala koi aa jaata. Jo pack theek aakhri rupaye tak le le, wo khareeda jaata hai.
- Har pack ki ek line print karo, aur end me kitna bacha. Rakam likhne ke liye `money` taiyaar hai.

Asli dukaan me 40,000 cards hain, isliye cursor par ek-ek document karke chalo, `for await` se. Tumhari file me `toArray` nahi hona chahiye.

Example:

```
Maggi 70 g: ₹336.00
Toor dal 1 kg: ₹1450.00
Left: ₹214.00
```
