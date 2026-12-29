**`components/dye-finder.tsx` poora karo taaki visitor jo bhare wo address me jaaye.** Abhi address `/dyes` hi rehta hai aur list nahi badalti. Page taiyaar hai: wo address se `q`, `source` aur `page` padhta hai aur server par list banata hai.

- `Dye name` field **har letter** par `q` set karta hai. Tez typing me bhi ek letter nahi khota.
- `Source` field `source` me option ki value rakhta hai, jaise `insect`.
- Har field doosre ka set kiya hua rehne deta hai. Khaali field ya `All` ki address me koi key nahi hoti.
- Har badlaav `page` hata deta hai: nayi list pehle page se shuru hoti hai.
- **Back:** typing se browser history me naya kadam nahi banta. Source ke har chunaav se ek banta hai.
- Fields hamesha address wala hi dikhate hain: kholne par, Back ke baad, aur menu me `All dyes` click ke baad.
- Site phir load nahi hoti. Har naye address ka pata server ko chalna chahiye, isliye akela `window.history` kaafi nahi.

**Example.** `/` par `Find a dye` click karo aur `och` type karo. Address `/dyes?q=och`, list me Red ochre, Cochineal aur Yellow ochre. Back se `/` aata hai. Uski jagah `Insect` chuno to sirf Cochineal bachta hai, aur Back se teeno wapas aate hain.
