Handloom fair ke har weaver ka ek page hai, jaise `/weavers/savita-nandanwar`. Pages khulte hain, par do baatein galat hain.

Pehli, register ko har baar padhne ke fair ko paise lagte hain. `getWeaver()` server ke log me `register: read savita-nandanwar` jaisi line likhta hai, aur har visitor par ek nayi line aati hai. Doosri, address me naam galat ho to khaali page aata hai, aur search engines use list kar lete hain kyunki server status 200 deta hai.

**Weavers ke pages theek karo.** `app/weavers/[slug]/page.tsx` badlo. Nayi files bhi bana sakte ho.

- `getPrintedGuide()` chhapi hui guide ke weavers batata hai. Unke pages **pehle visitor ke aane se pehle taiyaar** hone chahiye: unhe kholne par register se kuch nahi padha jaata, pehli baar bhi nahi.
- Kuch weavers baad me jude aur guide me nahi hain, jaise `/weavers/rina-basumatary`. Unke pages bhi khulne chahiye. Yahan register padhna theek hai.
- Jo naam register me nahi hai, uske liye server status 404 deta hai. Page par heading `We do not know this weaver` aur `/` ka link `See all weavers` dikhta hai.
- Baaki galat addresses, jaise `/weevers`, par wahi message rehta hai jo abhi hai: `This page does not exist`.

**Example.** `/weavers/imran-momin` par `Imran Momin` dikhta hai, aur log khaali rehta hai. `/weavers/imran` par 404 aata hai.

Box ke liye `profile` class hai.
