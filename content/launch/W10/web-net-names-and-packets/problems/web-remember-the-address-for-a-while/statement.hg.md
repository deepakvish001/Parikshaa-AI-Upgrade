Ek railway station par log enquiry counter se `parcel.example` jaise naam ka address poochte hain. Clerk head office yaani **server** ko phone kar sakta hai, par usme time lagta hai. Isliye clerk jawab kuch der yaad rakhta hai. Computers DNS ke jawab ke saath yahi karte hain.

Har address ke saath server ek **TTL** ("time to live") bhi deta hai: jawab kitne seconds tak yaad rakha ja sakta hai.

**Class `NameCache` likho.**

- `new NameCache(askServer)` khaali yaaddasht se shuru hota hai. `askServer(name)` server ko phone karta hai aur ek object `{ address, ttl }` return karta hai, jo server ke paas us naam ke liye **is waqt** hai.
- `answer(time, name)` ek string return karta hai.
  - Agar is naam ka jawab second `s` par lifetime `ttl` ke saath yaad rakha gaya tha, aur `time < s + ttl` hai, to `askServer` ko call kiye **bina** wahi use karo. Address, word `cache` aur bache hue seconds `s + ttl - time` return karo: jaise `192.0.2.7 cache 40`.
  - Warna `askServer` ko **ek baar** call karo. Address aur word `server` return karo: jaise `192.0.2.7 server`. Is jawab ko second `time` se yaad rakho, usi naam ke purane jawab ki jagah. Jis jawab ka `ttl` `0` hai wo sirf isi ek sawaal ke liye hai aur kabhi yaad nahi rakha jaata.

Yaad rakha jawab use karne se uski life nahi badhti. Server ka data kabhi bhi badal sakta hai; clerk ko koi nahi batata, isliye yaad rakha jawab apna time khatam hone tak chalta hai, chahe tab tak wo purana ho chuka ho.

Class ke aas paas ka program events ko order mein chalata hai. `SET` server ka data badalta hai, `ASK` `answer` ko call karta hai. Wo `askServer` ke calls ginta hai.
