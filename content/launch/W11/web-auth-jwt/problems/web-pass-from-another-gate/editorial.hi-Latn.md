## Idea

Shared secret me jo pass check kar sakta hai, wo pass bana bhi sakta hai. Jab tak ek hi server dono kaam karta hai, yeh theek hai. Yahan ek office sign karta hai aur kai jagah check hoti hai, isliye keys do hain: private key signature banati hai, public key use sirf dekhti hai.

Sahi signature batata hai ki pass **kisne likha**. Wo yeh nahi batata ki pass **aapke liye** hai. Gate ko chaar baatein poochni hain: kya yeh hamare tareeke se sign hua hai, kisne diya, kis jagah ke liye, aur kya abhi chal raha hai.

## Ek-ek kadam

**1. Algorithm ka naam server batata hai.** `algorithms: ["RS256"]` use pakka kar deta hai. Pass ke header me bhi `alg` field hota hai, par use bhejne wale ne likha hai. Purana code visitor se hi pooch raha tha ki aapko kaise check karein.

**2. Kisne diya?** `issuer` `iss` ko compare karta hai. Ek hi key aksar kai offices ke liye sign karti hai, tab sirf signature se unme fark nahi dikhta.

**3. Kis jagah ke liye?** `audience` `aud` ko compare karta hai. Standard me wo ek text bhi ho sakta hai aur list bhi, aur package dono jaanta hai.

**4. Kab tak?** Hamari apni ghadi, aur bina end wala koi pass nahi, jaise pichhle problem me.

## Chor kya try karega

- **`alg` me `none`.** Signature hai hi nahi, aur pass khud kehta hai ki aisa hi hona chahiye. Jo code baat maan le wo use andar aane deta hai.
- **Public key ke saath `HS256`.** Yeh sabse chaalak wala hai. `HS256` ko ek secret text chahiye jo dono taraf pata ho. Chor public key ke text ko hi wo secret bana leta hai. Agar gate header me `HS256` padhe aur wo bhi apni key ka text use kare, to dono ka signature ek hi nikalta hai. Jo gate sirf `RS256` jaanta hai wo yahan tak pahunchta hi nahi.
- **Kisi aur jagah ka asli pass.** Usme kuch bhi jhooth nahi hai. Use sirf `aud` rokta hai.

## Aam galtiyan

- **Sirf `none` ko mana karna.** Jo mana hai uski list me hamesha kuch chhoot jaata hai. Jo ek cheez chalti hai, uska naam likho.
- **Text par `aud.includes("gate")`.** Tab `back-gate` bhi chal jaata hai, kyunki usme wahi word hai.
- **`aud === "gate"`.** Do jagah ka imaandaar pass mana ho jaata hai.

Kaam par office apni public keys ek address par rakhta hai, aur `jose` package unhe wahan se laata hai aur office naya pair le to khud badal leta hai.

## Poora solution

[[code-tabs]]
