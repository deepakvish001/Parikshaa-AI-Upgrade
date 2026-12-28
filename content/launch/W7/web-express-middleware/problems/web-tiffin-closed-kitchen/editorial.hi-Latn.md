## Idea

Express aapki file ki cheezein upar se neeche try karta hai, aur jahan jawab chala gaya wahin ruk jaata hai. Isliye function ki **jagah** tay karti hai ki wo kya kar sakta hai. Routes ke upar wo guard hai: kisi route tak pahunchne se pehle request ko rok sakta hai. Sab routes ke neeche use wahi request dikhti hai jo kisi ne nahi li, aur `404` ka matlab yahi hai.

## Ek-ek kadam

**1. Guard, order wale routes ke upar.** `app.use("/orders", …)` `/orders` ke liye chalta hai aur uske neeche ke har address ke liye bhi, isliye extra roti bhi isme aa jaati hai. Wo method dekhta hai, kyunki `GET /orders` ko chalte rehna hai.

**2. Roko ya aage bhejo, dono kabhi nahi.** Kitchen band ho to `503` bhejo aur `return` karo. Nahi to `next()` call karo. `return` zaroori hai: uske bina function `next()` tak pahunch jaata hai, route chalta hai, aur order rakh liya jaata hai jabki poochhne wale ko mana kiya gaya tha.

**3. `404`, sabse neeche.** Bina address wala `app.use` har method aur har address leta hai. Kisi condition ki zaroorat nahi, kyunki request yahan tabhi aati hai jab kisi route ne jawab nahi diya. `req.originalUrl` poora address hai, `?` aur uske baad ki cheezon ke saath.

## Aam galtiyan

- **Jawab diya, phir bhi `next()`.** Poochhne wale ko `503` dikhta hai, aur cook ko list me order milta hai.
- **Har `POST` par guard.** Wo `POST /kitchen/open` ko bhi rok deta hai, aur kitchen phir kabhi khul nahi sakta.
- **`404` ke liye `app.get`.** Galat address par `POST` ya `DELETE` karne wale ko ab bhi HTML page milta hai.
- **`404` routes ke upar.** Tab sabka jawab wahi de deta hai.

## Poora solution

[[code-tabs]]
