Meena apne bank mein logged in hai, isliye uske browser mein bank ki cookies hain. Doosre tab mein wo ek coupon site kholti hai, aur wo page chupke se bank ko ek request bhejta hai. Kya bank ki cookies saath jaani chahiye? Cookie khud bata sakti hai, `SameSite` naam ke attribute se.

**Ek site ya do?** Wo address dekho jahan **se** request aati hai aur wo jahan jaati hai. Wo ek hi site hain agar scheme (`http` ya `https`) aur **site name** dono barabar hain. Port se farq nahi padta.

Aapko **endings** ki ek list milti hai, jaise `example` aur `co.example`, jinke neeche koi bhi apna naam le sakta hai. Host ka site name aise milta hai:

- Ending host par fit hoti hai agar host wahi ending hai, ya ek dot aur us ending par khatam hota hai. Isliye `co.example` `my.co.example` par fit hoti hai par `taco.example` par nahi.
- **Sabse lambi** fit hone wali ending lo. Koi fit na ho to host ka aakhri part lo (aakhri dot ke baad ka).
- Site name wo ending hai, aage ek aur part ke saath: `a.b.co.example` `b.co.example` ka hai.
- Host khud hi ending ho to aage koi part nahi hai. Tab host hi apna site name hai.

`from` agar `-` hai, to Meena ne address khud type kiya. Ye same site gina jaata hai.

**Kaunsi cookies jaati hain?** Yahan saari cookies usi host ki hain jisse poocha ja raha hai. Har ek ki `SameSite` value hai aur wo **secure** hai ya nahi.

- Secure cookie sirf `https` address par jaati hai.
- `None` jo secure nahi hai, use browser mana kar deta hai: wo kabhi nahi jaati.
- Same site ko baaki saari cookies jaati hain.
- Doosri site ko `Strict` kabhi nahi jaati. `None` jaati hai. `Lax` sirf tab jaati hai jab request `move` hai **aur** uska method `GET`, `HEAD`, `OPTIONS` ya `TRACE` hai. `move` browser ke bar ka address badalta hai, jaise link par click; `part` page ke andar load hota hai, jaise image.
- `SameSite` value mein capital aur small letters barabar hain. Value na ho (`-`) ya koi aur word ho to wo `Lax` gini jaati hai. (Is par browsers alag hain; Chrome aisa karta hai. Nayi cookies ke liye uski chhoti si chhoot humne chhod di hai.)

**`cookiesSent(endings, cookies, request)` likho.** `endings` texts ka `Set` hai, `cookies` `{name, sameSite, secure}` ka array aur `request` `{method, kind, from, to}` hai. Jo cookies jaati hain unke naamon ka array return karo, diye hue kram mein.

Function ke aas paas ka program input padhta hai, har request ke liye use call karta hai aur print karta hai.
