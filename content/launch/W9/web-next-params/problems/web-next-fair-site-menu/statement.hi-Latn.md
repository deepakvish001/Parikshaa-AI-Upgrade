**`components/site-menu.tsx` poora karo taaki menu us jagah par nishaan lagaye jahan visitor hai.** Menu root layout me hai, jo page badalne par waisa hi rehta hai, isliye menu ko khud naya address pakadna hoga. Layout aur pages read-only hain.

- Current jagah ke link par `aria-current="page"` hai. Kisi aur link par `aria-current` nahi.
- `Workshops` par nishaan `/workshops` par aur **uske neeche ke har page par** hai, jaise `/workshops/spinning`. Yahi rule `For schools` aur `Food court` ka hai.
- `/workshops-for-schools` alag jagah hai, `/workshops` ke neeche nahi: wahan sirf `For schools` par nishaan hai.
- `Home` par nishaan sirf `/` par.
- `?` ke baad kya hai, usse fark nahi padta.
- Nishaan har kadam ke saath chalta hai: menu click, page ke link, aur browser ke Back ke baad. Site phir load nahi hoti.

**Example.** `/` par `Home` par nishaan hai. `Workshops` click karo to nishaan wahan jaata hai. `Spin yarn on a charkha` click karne se `/workshops/spinning` khulta hai, aur nishaan `Workshops` par hi rehta hai.

Style taiyaar hai: nishaan wala link peela ho jaata hai.
