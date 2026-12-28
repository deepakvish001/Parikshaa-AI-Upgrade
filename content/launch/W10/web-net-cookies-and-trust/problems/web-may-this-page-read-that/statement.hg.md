Ek school ka result page wo marks dikhana chahta hai jo board ke data server par hain. Page ka script wahan request bhejta hai. Browser use bhejta hai, par answer script ko tabhi deta hai jab board ka server ijaazat de. Aap browser ho.

**Origin.** Address ka origin uska scheme, host aur port hai. Text mein ye small letters mein `scheme://host` hai, aur `:port` sirf tab judta hai jab port us scheme ka apna na ho (`http` ka `80`, `https` ka `443`). Page aur maange gaye address ka origin ek ho to result `same origin` hai aur aage kuch check nahi hota.

**Simple ya nahi?** Do origins ke beech request simple hai agar dono baatein sach hon:

- Uska method theek `GET`, `HEAD` ya `POST` hai.
- Script ka joda hua har header harmless hai. Harmless hain `Accept`, `Accept-Language` aur `Content-Language`, aur `Content-Type` bhi, agar uski value, pehle `;` tak padhi hui, aas paas ke spaces ke bina aur capital-small ka farq kiye bina, `application/x-www-form-urlencoded`, `multipart/form-data` ya `text/plain` hai.

Header ke naam hamesha capital-small ka farq kiye bina milaye jaate hain. (Asli browser values ki lambai aur signs bhi dekhte hain. Humne wo chhod diya hai.)

**Origin check**, server ke kisi reply ke liye:

- `Access-Control-Allow-Origin` hona chahiye. Wo theek page ke origin ka text ho, ya theek `*`; par request credentials (cookies ya login) ke saath ho to `*` kaafi nahi hai.
- Credentials ke saath `Access-Control-Allow-Credentials` bhi theek `true` hona chahiye.

**Preflight.** Request simple na ho to browser pehle apni ek chhoti request se server se ijaazat maangta hai. Uske reply ko ye sab pass karna hai:

1. Uska status `200` se `299` tak hai.
2. Wo origin check pass karta hai.
3. Method `GET`, `HEAD` ya `POST` hai, ya `Access-Control-Allow-Methods` ki list mein hai. Methods capital-small ke farq **ke saath** milaye jaate hain.
4. Jo header harmless nahi hai, wo har ek `Access-Control-Allow-Headers` ki list mein hai.

Dono lists mein entries ke beech comma hai; entry ke aas paas ke spaces nahi gine jaate. Header na ho to list khaali hai. Bina credentials wali request mein entry `*` ka matlab har method ya har header hai, sivaay `Authorization` ke: wo naam poora likha hona chahiye. Credentials ke saath `*` ka koi khaas matlab nahi hai.

Chaaron mein se ek bhi fail ho to result `blocked: preflight` hai aur asli request kabhi nahi bheji jaati.

**Asli answer** ko phir origin check pass karna hai. Na kare to result `blocked: answer` hai. Uske status se farq nahi padta. Pass kare to simple request ka result `allowed` hai aur baaki ka `allowed after preflight`.

**`mayRead(page, request, preflight, answer)` likho.** Ye result ko text mein return karta hai. `page` page ka address hai. `request` `{method, url, credentials, headers}` hai, jisme `credentials` `true` ya `false` hai aur `headers` `[name, value]` ka array. `preflight` `{status, headers}` hai aur `answer` `{headers}`; yahan `headers` ek `Map` hai, header ke naam (**small letters mein**) se value tak. Input mein dono replies hamesha hote hain, tab bhi jab browser wahan tak pahunchta hi nahi.

Function ke aas paas ka program cases padhta hai aur results print karta hai.
