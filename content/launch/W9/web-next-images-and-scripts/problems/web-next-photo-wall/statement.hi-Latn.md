Nadipur Today ke readers photos aur posters bhejte hain, aur unme se chhe photo wall par lage hain. Unke shape alag alag hain: oonche, chaude, bahut chaude. Wall ke neeche town ke reading room ki big screen ka preview hai.

**1. Pictures lagao, `components/photo-wall.tsx` aur uski style sheet `components/photo-wall.module.css` me.** `lib/pictures.ts` har ek ka `src`, `alt`, `title` aur `kind` deta hai, par size nahi.

- Har picture ko `next/image` ke `Image` se dikhao, uske box ke andar.
- Har picture apna poora box leti hai aur usse bahar kabhi nahi jaati. Boxes taiyaar hain: sab barabar, chaar chaude aur teen oonche.
- `photo` box ko kinaaron tak bharti hai. Jo fit nahi hota wo kat jaata hai.
- `poster` me kinaare tak shabd hote hain, isliye wo poora dikhta hai. Uske bagal me khaali jagah chalegi.
- Koi picture kheenchi hui nahi dikhti.

**2. Headline ke fonts ek hi jagah rakho, `app/globals.css` me.** Aaj `Georgia, "Times New Roman", serif` wahan chaar baar likha hai. Use ek baar CSS variable `--headline` me rakho, aur chaaron jagah variable use karo. Page pehle jaisa hi dikhta hai.

Big screen ki apni style sheet pehle se `--headline` ko `Verdana, Geneva, sans-serif` par set karti hai. Tumhare badlaav ke baad us block ki har headline aur quote me wahi fonts hone chahiye.

Example: kabaddi ka poster apni sabse upar ki line se `Entry free` tak dikhta hai, aur uske left aur right me khaali jagah hoti hai.
