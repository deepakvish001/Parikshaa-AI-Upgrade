## Idea

Connection kholna dheema kaam hai: computer dhundho, ek doosre ko namaste karo, login karo. Khule connection par sawaal poochhna tez hai. Isliye server database ko ek hi baar kholta hai, start hote waqt, aur har request usi khule hue ko use karti hai.

ES module me `await` file ke sabse upar wale level par likha ja sakta hai. Program us line par rukta hai, aur `app.listen` uske baad aata hai. Jab server apni pehli request leta hai, `db` taiyaar hota hai.

[[code-tabs]]

## Ek client, kai connections

To kya ab parents ko ek connection ke liye line lagani padegi? Nahi. `MongoClient` ek **pool** rakhta hai: khule connections ka ek set. Sawaal ek khaali connection leta hai aur jawab ke baad lauta deta hai. Koi khaali nahi hai to client ek aur khol leta hai, ek limit tak (`maxPoolSize`, 100 jab tak aap na badlo). Har request ke liye alag client ye sab phenk deta hai: har ek apna pool banata hai, ek baar use karta hai, aur khula chhod deta hai.

## Agar pehla connection hi fail ho

Driver 30 second tak koshish karta rehta hai (`serverSelectionTimeoutMS`, jab tak aap ise na badlo). Phir `await openDb()` error throw karta hai, program error ke saath khatam hota hai, aur `listen` tak baat pahunchti hi nahi. Ye achha hai: jo server apne data tak nahi pahunch sakta, use requests nahi leni chahiye. Error log me hota hai, aur jo bhi program ko chalata hai, jaise Docker ya systemd, use phir se start kar sakta hai. Error ko sirf isliye catch mat karo ki bina database ke aage badh sako.

## Aam galtiyan

- **Route ya middleware me kholna.** Dono har request par chalte hain, isliye har baar naya client banta hai.
- **Pehle listen karna.** `listen` aur khule database ke beech ek gap hota hai. Us beech jo maangta hai use 500 milta hai.
- **Pehli request par `if (!db) db = await openDb()`.** Ek ke baad ek aayein to chalta hai. Par jab aath saath aati hain, to aathon ko `db` khaali dikhta hai, aur aathon ek ek khol dete hain.
- **List ek variable me.** Tez hai, par naye notices database tak kabhi nahi pahunchte, aur restart unhe bhula deta hai.
