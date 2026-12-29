**Weavers ke pages theek karo, jaise `/weavers/savita-nandanwar`, `app/weavers/[slug]/page.tsx` badal kar.** Nayi files bhi bana sakte ho. Do cheezein galat hain. Register ka har read paise leta hai, aur `getWeaver()` har visitor par `register: read savita-nandanwar` jaisi log line likhta hai. Aur galat naam ke khaali page ko search engines list kar lete hain, kyunki uska status 200 hota hai.

- `getPrintedGuide()` printed guide ke weavers batata hai. Unke pages **pehle visitor se pehle taiyaar** hon: unhe kholne par register se kuch nahi padha jaata, pehli baar bhi nahi.
- Kuch weavers baad me jude aur guide me nahi, jaise `/weavers/rina-basumatary`. Unke pages bhi khulne chahiye; yahan read theek hai.
- Register me na hone wale naam par server status 404 deta hai. Page par heading `We do not know this weaver` aur `/` ka link `See all weavers`.
- Baaki galat addresses, jaise `/weevers`, par wahi message: `This page does not exist`.

**Example.** `/weavers/imran-momin` par `Imran Momin` dikhta hai aur log khaali rehta hai. `/weavers/imran` 404 deta hai.

Box ke liye `profile` class hai.
