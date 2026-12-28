## Idea

Signature ek mohar hai, lifafa nahi. Wo saabit karta hai ki cookie hamne likhi; wo kuch chhupata nahi, aur ye bhi nahi batata ki hamne **kab** likhi. Isse teen baatein nikalti hain. Koi niji cheez andar nahi jaati. Jo badalta hai wo bhi andar nahi jaata, kyunki kal ki cookie par bhi mohar sahi hai. Bachti hai ek lambi random id; rides aur phone us id ke naam par server ke paas rehte hain.

## Ek-ek kadam

**1. Pass.** Id se pass tak ek `Map`. `randomUUID()` aisi id deta hai jo try karte karte kisi ko nahi milti.

**2. Saare secrets.** `cookie-parser` ek list le leta hai. Sign pehle wale se karta hai, aur padhte waqt sabko try karta hai:

```js
dayPass.use(cookieParser(process.env.COOKIE_SECRETS.split(",")));
```

Secret isi tarah badla jaata hai, bina har passenger ko bahar kiye: naya aage lagao, ek din ruko jab tak purani cookies khatam ho jaayein, phir purana hata do.

**3. Baad ke dono routes ke liye ek hi gate.** Sahi signature wali value `req.signedCookies` me aati hai, badli hui cookie wahan `false` hoti hai, aur bina sign ki cookie `req.cookies` me reh jaati hai. Hame bas itna poochhna hai: kya ye signed value kisi pass ka naam hai?

```js
const id = req.signedCookies.dayPass;
const pass = passes.get(id);
```

Nahi hai to `clearCookie` aur `401`. Phir browser wo cookie bhejna band kar deta hai jo kabhi chal hi nahi sakti.

**4. Naye secret se sign.** `cookie-parser` nahi batata ki kaun sa secret fit hua. Jaanna zaroori bhi nahi: gate har achhe jawab ke saath wahi id dobara bhejta hai, aur wo hamesha pehle secret se sign hoti hai.

## Aam galtiyan

- **Rides cookie me.** Sab chalta hai, chaar rides aur `409` bhi. Par jisne pehli cookie ki copy rakh li wo hamesha ghoomta rahega: uska signature sahi hai.
- **Phone number hi id.** Signed hai, haan, phir bhi koi bhi padh sakta hai.
- **`req.signedCookies.dayPass ?? req.cookies.dayPass`.** Niyat achhi hai, par ab koi bhi haath se cookie likh sakta hai.
- **Purani cookie maan lena, par nayi na dena.** Jis din purana secret hatega, wo saare pass mar jaayenge.

Asli dukaan me pass bhi din ke saath khatam hota hai: rides ke saath bechne ka time bhi rakho. `Max-Age` browser se bas ek anurodh hai. Aur passes database me rehte hain, taaki restart me ek bhi na khoye.

## Poora solution

[[code-tabs]]
