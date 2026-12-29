**`components/care-tips.tsx` poora karo taaki har kapde ke neeche ka button uske dhone ke tips dikhaye aur chhupaye.** Abhi dabane par kuch nahi hota. Page taiyaar hai aur component ko ek `name` aur `tips` ki list deta hai.

Next.js me component **server par** chalta hai, jab tak tum kuch aur na kaho. Server HTML banata hai aur bhej deta hai. Component ka code wahin reh jaata hai, isliye browser me click sunne wala ya kuch yaad rakhne wala koi nahi hota: na `onClick`, na `useState`.

Jis file ki pehli line `"use client"` hai, wo alag hai. Uske components browser ko bhi bheje jaate hain, aur wahan click aur state waise hi chalte hain jaise saadhe React me.

**Rules**

- Shuru me tips nahi dikhte, aur button par likha hai `Show care tips for Chanderi` (kapde ke apne naam ke saath).
- Click karne par us kapde ke saare tips dikhte hain, har ek apne `<li>` me. Ab button par likha hai `Hide care tips for Chanderi`.
- Agla click unhe phir chhupa deta hai, aur button par dobara `Show …` aa jaata hai.
- Har kapda apne aap khulta aur band hota hai. Do ek saath khule reh sakte hain.

**Example.** `Show care tips for Chanderi` dabao: `Wash by hand in cold water.` aur `Dry it in the shade.` dikhne lagte hain. Baaki do kapde jaise the waise hi rehte hain.

`app/globals.css` me button ke liye `tips-button` aur list ke liye `tips` class hai.
