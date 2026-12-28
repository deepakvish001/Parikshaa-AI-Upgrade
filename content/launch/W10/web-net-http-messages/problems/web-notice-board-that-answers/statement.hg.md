Ek gaon apna notice board web par rakhta hai. Ek chhota server notices rakhta hai, har ek ka ek number hai, aur **requests** ka jawab deta hai. Request mein ek method, ek path aur kabhi kabhi ek text hota hai.

Sahi paths do tarah ke hain: `/notices` poora board hai, aur `/notices/N` notice number `N` hai, jahan `N` 1 ya usse bada poora number hai, aage extra zero ke bina. Baaki har path anjaan hai aur use status `404` milta hai, method chahe jo ho.

**Board, `/notices`**

- `GET`: `200`. Body mein board par abhi lage notices ki ginti hai, jaise `3`.
- `POST` text ke saath: naya notice lagata hai, `201`, header `Location: /notices/N` ke saath. Uska number `N` is board par **kabhi bhi** use hue sabse bade number se ek zyada hai, un notices ko bhi ginkar jo ab hat chuke hain. Naye board par wo 1 hai.

**Ek notice, `/notices/N`**

- `GET`: `200`, body mein notice ka text.
- `PUT` text ke saath: `201` agar ab tak notice `N` nahi tha, `200` agar uska text badla gaya.
- `DELETE`: notice utaar deta hai, `204`.
- Notice `N` na ho to `GET` aur `DELETE` par `404`.

**Dono ke liye**

- `HEAD` wahi status aur header deta hai jo `GET`, par body nahi.
- `GET` ya `HEAD` ke `200` jawab mein header `Content-Length: L` hota hai, jahan `L` `GET` ki body ke letters ki ginti hai.
- Sahi path par koi aur method ho to `405`, chahe notice `N` ho hi na. Header board ke liye `Allow: GET, HEAD, POST` hai aur ek notice ke liye `Allow: GET, HEAD, PUT, DELETE`.

Text khaali ho sakta hai; notice phir bhi laga hua hai. Jin headers ka naam upar nahi aaya wo yahan chhod diye gaye hain, asli server aur bhi bhejta hai.

**Class `Board` likho**, method `answer(method, path, text)` ke saath. Wo `{ status, header, body }` return karta hai: ek number aur do strings, jo na ho wo `""`. Class ke aas paas ka program ek board banata hai, use kram se requests bhejta hai aur print karta hai.
