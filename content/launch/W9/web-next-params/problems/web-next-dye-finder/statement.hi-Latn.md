Ek bunkar apni behen ko wo dye bhejna chahti hai jo use mili. Par dono fields me kuch bhi likho, address hamesha `/dyes` rehta hai, aur list kabhi nahi badalti.

Page taiyaar hai: wo address se `q`, `source` aur `page` padhta hai aur server par list banata hai.

**`components/dye-finder.tsx` poora karo: visitor jo bhare wo address me jaaye.**

- `Dye name` field **har letter** par `q` set karta hai. Koi kitna bhi tez type kare, ek bhi letter nahi khota.
- `Source` field `source` me option ki value rakhta hai, jaise `insect`.
- Har field wo rehne deta hai jo doosre ne set kiya. Khaali field ki, ya `All` ki, address me koi key nahi hoti.
- Har badlaav `page` ko hata deta hai: nayi list apne pehle page se shuru hoti hai.
- **Back:** typing se browser ki history me naya kadam nahi banta. Source ke har chunaav se ek banta hai.
- Fields hamesha wahi dikhate hain jo address me hai: use kholne par, Back ke baad, aur menu me `All dyes` par click ke baad.
- Site phir se load nahi hoti. Har naye address ka pata server ko chalna chahiye, isliye akela `window.history` kaafi nahi hai.

**Example.** `/` par `Find a dye` par click karo aur `och` type karo. Address `/dyes?q=och` hai, aur list me Red ochre, Cochineal aur Yellow ochre hain. Ek Back se `/` aata hai. Agar uski jagah `Insect` chuno to sirf Cochineal bachta hai, aur Back se teeno wapas aate hain.
