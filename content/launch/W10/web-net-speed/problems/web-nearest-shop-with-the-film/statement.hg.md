Film ke gaane door ek main server par rakhe hain. Jaldi pahunchane ke liye company ki `s` **shops** hain, yaani alag jagahon par servers, aur har ek kuch gaanon ki copies rakhti hai. `m` towns ke log gaane maangte hain.

`delay[i][j]` ms mein wo time hai jo town `i` ki request ko shop `j` tak jaane aur wapas aane mein lagta hai. `origin[j]` wo time hai jisme shop `j` main server se ek gaana laati hai. Har shop mein `room` gaanon ki jagah hai. Shuru mein saari shops khuli aur khaali hain.

**Request:** town ki gaane ki request us **khuli** shop ko jaati hai jiska delay is town ke liye sabse kam hai; delay barabar ho to chhote number wali shop jeetti hai. Us shop ke paas gaana hai ya nahi, isse farq nahi padta.

- Shop ke paas gaana hai: **hit**. Time bas delay hai.
- Nahi hai: **miss**. Shop gaana laati hai aur rakh leti hai. Time delay plus shop ka `origin` hai. Agar jagah bhari hai, to wo pehle us gaane ko hataati hai jo is shop par sabse lambe time se nahi maanga gaya.

Hit aur miss dono maangna gine jaate hain. Har shop sirf apne gaane aur apni requests dekhti hai.

**Shop band ho sakti hai aur phir khul sakti hai.** Band hone par use koi request nahi milti, par uske gaane rehte hain aur use yaad rehta hai ki wo kis kram mein maange gaye the. Band shop ko band karna ya khuli ko kholna kuch nahi badalta.

**Class `Shops` likho**, jisme hon:

- `constructor(delay, origin, room)`: upar wale arrays; towns aur shops `0` se gine jaate hain.
- `setOpen(shop, open)`: `open` `true` ya `false` hai.
- `get(town, song)`: `[shop, hit, ms]` return karta hai, jahan `hit` `true` ya `false` hai, ya saari shops band hon to `null`.

Server chunne aur jagah banane ka ye ek simple tareeka hai. Aise asli networks (**CDN**) load bhi dekhte hain, aur ye bhi ki copy kitni der chal sakti hai. Class ke aas paas ka program events padhta hai aur print karta hai.
