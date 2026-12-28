## Idea

Id utni hi achhi hai jitne kam log use jaante hain. Login se pehle wo ek aadha likha text kholti hai, isliye koi uski zyada parwah nahi karta. Login par wahi id achanak ek person ka account kholne lagti. Jo use pehle se jaanta tha, uske paas ab account bhi hai.

Is attack ko **session fixation** kehte hain. Chor id churata nahi. Wo id **deta** hai, aur intezaar karta hai. Isliye niyam yeh hai: jab session ke rights badhte hain, uski id badalti hai.

## Ek-ek kadam

**1. Id banane ki ek hi jagah.** `begin` id banata hai, session ko uske neeche rakhta hai aur cookie bhejta hai. `Map` me aur koi kuch nahi jodta:

```js
const id = randomBytes(32).toString("base64url");
```

**2. Jo id aapne nahi banayi, us par bharosa mat karo.** Cookie ki id `Map` me nahi hai to visitor ko naya maano. Agar aap aayi hui id ke neeche hi session rakh lo, to attacker ek aasaan id chun sakta hai, use browser me daal sakta hai, aur draft ko likhte-likhte padh sakta hai.

**3. Login par, isi order me.** Purane session se draft padho, purana session delete karo, phir draft aur flat ke saath naya shuru karo. Agar purane session me pehle se flat hai, to ho sakta hai koi aur is computer par use khula chhod gaya ho: tab uska draft agle person ke liye nahi hai, aur naya session khaali shuru hota hai.

**4. Record bhi naya banao.** Agar purani aur nayi id ek hi object par jaati hain, to purani id ab bhi uski chaabi hai. Browser ke paas nayi cookie hai, sab theek dikhta hai, aur chor andar hai.

## Aam galtiyan

- **Jo session pehle se hai usi par `flat` set karna.** Yeh sabse chhota code hai, aur wahi hole hai.
- **Bina padhe delete karna.** Safe hai, par visitor ka text gaya.
- **Sab kuch saath le jaana.** Sirf wo lo jisse nuksaan na ho, yahan draft. Purane rights kabhi saath mat lo.

Kaam par `express-session` me iske liye `req.session.regenerate()` hai. Wo khaali session deta hai, aur draft aap khud wapas rakhte ho. Id tab bhi badlo jab koi password badle ya admin bane. Asli server visitors ke wo sessions bhi hata deta hai jo koi use nahi karta, kyunki har visit ek session banati hai.

## Poora solution

[[code-tabs]]
