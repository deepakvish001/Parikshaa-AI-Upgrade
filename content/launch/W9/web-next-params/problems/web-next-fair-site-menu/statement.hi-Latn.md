Handloom fair ka menu har page par ek jaisa dikhta hai. Jo visitors search engine se aate hain, unhe pata nahi chalta ki wo site me kahan hain.

Menu root layout me hai. Jab koi link par jaata hai to sirf page badalta hai, layout waisa hi rehta hai. Isliye menu ko khud dhyaan dena hoga ki address ab doosra hai.

**`components/site-menu.tsx` poora karo: menu us jagah par nishaan lagata hai jahan visitor hai.** Layout aur pages read-only hain.

- Abhi wali jagah ke link par `aria-current="page"` hai. Kisi aur link par `aria-current` nahi hai.
- `Workshops` par nishaan `/workshops` par hai aur **uske neeche ke har page par** bhi, jaise `/workshops/spinning`. Yahi rule `For schools` aur `Food court` ka hai.
- `/workshops-for-schools` apni alag jagah hai, `/workshops` ke neeche ka page nahi: wahan sirf `For schools` par nishaan hai.
- `Home` par nishaan sirf `/` par hai.
- Address me `?` ke baad kya hai, usse fark nahi padta.
- Nishaan har kadam ke saath chalta hai: menu me click ke baad, page ke kisi link ke baad, aur browser ke Back button ke baad. Site phir se load nahi hoti.

**Example.** `/` par `Home` par nishaan hai. `Workshops` par click karo to nishaan wahan jaata hai. `Spin yarn on a charkha` par click karne se `/workshops/spinning` khulta hai, aur nishaan `Workshops` par hi rehta hai.

Style taiyaar hai: nishaan wala link peela ho jaata hai.
