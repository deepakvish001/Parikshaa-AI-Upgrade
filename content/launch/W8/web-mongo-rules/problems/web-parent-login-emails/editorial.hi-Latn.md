## Idea

Yahan do sawaal hain, aur dono ka apna jawab hai.

**Do addresses ek kab hote hain?** Unique index text ko letter by letter compare karta hai, isliye `Wilson@` aur `wilson@` do values hain. Ek doosra field save karo, yahan `emailKey`, bina bahar ke spaces ke aur small letters me. Database `emailKey` compare karta hai; page `email` dikhata hai.

**Rule kiske liye hai?** Sirf un active logins ke liye jinme email hai. **Partial index** sirf wahi documents rakhta hai jo uske `partialFilterExpression` me fit hote hain. Baaki sab usme hain hi nahi, isliye kisi se takra nahi sakte.

[[code-tabs]]

## Jinka email nahi, wo kyun zaroori hain

Saade unique index me jis document me field nahi hai, use aise gina jaata hai jaise usme `null` ho, aur `null` bhi wahan ek hi baar aa sakta hai. Bina email wale doosre parent ko mana ho jaata. Condition me `emailKey: { $exists: true }` ho to ye documents bahar rehte hain.

## Andar aane ka doosra raasta

Document baad me, kisi badlaav se bhi index me aa sakta hai. Band login khulta hai to `active` `true` ho jaata hai, document ab condition me fit hai, aur database use baaki sab se compare karta hai. Address kisi aur ke paas hai to `updateOne` error 11000 throw karta hai aur login band hi rehta hai. Isliye `open` ko bhi wahi dhyaan chahiye jo `add` ko.

## Aam galtiyan

- **`email` par unique, jaisa type hua.** Ek capital letter se doosra login ban jaata hai.
- **Sirf small letters save karna.** Rule sahi hai, par parent ko ab wo nahi dikhta jo type kiya tha.
- **Bina condition ke unique.** Band logins apna address hamesha ke liye rok lete hain.
- **Bina `catch` ka `open`.** Rule chalta hai, par jawab `500` hota hai.

Asli MongoDB letters ke liye ek aur raasta deta hai: strength 2 ki collation wala index capital aur small letters ko barabar maanta hai. Spaces ka kaam tab bhi aapka hai.
