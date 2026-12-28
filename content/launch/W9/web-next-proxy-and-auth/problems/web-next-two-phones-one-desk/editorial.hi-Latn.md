## Ek request ke peeche chalo

Purane phone ki cookie lo aur khud `/desk` maango, redirects ke peeche gaye bina. Jawab hai `307`, `/sign-in` par. Usi cookie se `/sign-in` maango: `307`, `/desk` par. Do jawab, aur gol chakkar poora.

Ab poocho ki har jawab kisne bheja. Pehla desk page se aaya: usne store padha, aur session ja chuka hai. Doosra proxy se aaya: usne ek cookie dekhi. Yaani do jagah ek hi sawaal ka jawab deti hain, "kya ye person signed in hai?", aur unme se ek sirf andaaza lagati hai. Jab tak sab theek hai, dono ek hi baat kehte hain. Session is browser ke alawa kahin aur khatam hua, to dono hamesha alag baat kehte hain.

## Kaun kya keh sakta hai

Cookie ka na hona kuch saabit karta hai: uske bina koi signed in ho hi nahi sakta. Isliye proxy us person ko `/sign-in` par bhej sakta hai. Cookie ka hona kuch saabit nahi karta. "Tum signed in ho, desk par jao" sirf wahi jagah keh sakti hai jo store padhti hai, aur wo khud sign-in page hai. Aise baantne par chakkar ban hi nahi sakta, cookie me kuch bhi ho.

[[code-tabs]]

## Teen ilaaj jo nahi tikte

- **Proxy me store padhna.** Chakkar chala jaata hai, lekin proxy pages se pehle chalta hai, aur prefetch hue links ke liye bhi, isliye ab har visit do reads ka kharcha deti hai.
- **Desk page me cookie delete karna.** Page draw hote waqt cookies sirf padhi ja sakti hain. Next.js error throw karta hai, aur desk ki jagah wahi dikhta hai. Cookies ko action, route handler ya proxy badal sakta hai.
- **Proxy se redirect hatana aur wahin ruk jaana.** Tab signed-in person phir form ke saamne khada hota hai.

## Ek device, saare devices

**Sign out** cookie delete karta tha aur session khula chhod deta tha. Isliye ginti 2 par ruki rahi, aur isliye cookie ki copy chalti rahi. `endSession` isi ek ko khatam karta hai, `endSessionsOf` ek person ke saare. Cookie bhi delete hoti hai, par sirf browser ko saaf rakhne ke liye.

## Kaam par

Ye chakkar har us restart ke baad milega jisme sessions kho jaate hain, aur signing key badalne par bhi. Achha test ek minute leta hai: cookie me koi bhi shabd daalo aur dono pages kholo.
