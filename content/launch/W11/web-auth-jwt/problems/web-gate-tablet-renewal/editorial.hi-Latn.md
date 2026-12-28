## Idea

Short pass wapas nahi bulaya ja sakta, isliye wo short hai. Long token bulaya ja sakta hai, kyunki server list rakhta hai. Par copy bilkul asli jaisi dikhti hai. Kaise pata chale ki do hain?

Har token ko **ek hi baar** chalne do. Jab tak ek hi tablet use kar raha hai, har token agle se badalta jaata hai aur kisi ko kuch pata nahi chalta. Agar wahi token do logon ke paas hai, to kabhi na kabhi ek spent token lekar aayega. Wahi alarm hai.

## Ek-ek kadam

**1. Family.** Ek login ke saare tokens par ek hi family id hoti hai. Spent rows store me rehti hain: jo token aapne delete kar diya wo kisi bhi anjaan text jaisa dikhta hai, aur alarm nahi bajta.

**2. Dono ke liye khatam karo.** Spent token aaya to wo chor hai, ya chor ke baad aaya guard? Aap jaan nahi sakte. Isliye family khatam, aur asli guard password se dobara login karta hai. Sirf yahi family: guard ke doosre tablet ne kuch nahi kiya.

**3. Poochna aur likhna ek hi kadam me.** `find` aur `change` ke beech doosri request aa sakti hai, aur dono ko token naya dikhta hai. Isliye shart khud change ke andar jaati hai:

```js
await change({ hash, spent: false }, { spent: true })
```

Store ise ek saath poora karta hai. Ek caller ko 1 milta hai, baaki sabko 0.

**4. Pehle agla token.** Spent karne se pehle insert kyun? Agar pehle spent karo, to naya token store me pahunchne se pehle hi doosra caller family khatam kar sakta hai. Phir naya token aisi family me aata hai jo hai hi nahi, aur 14 din chalta rehta hai.

**5. Sirf hashes.** Store ki copy se kuch nahi khulna chahiye. Token lamba aur random hai, isliye yahan seedha SHA-256 kaafi hai. Password ke liye kaafi nahi hota.

## Aam galtiyan

- **Spent token ko sirf mana karna.** Jis chor ne pehle renew kiya, sabse naya token uske paas reh jaata hai.
- **Guard ke saare logins khatam karna.** Safe hai, par ek purani copy se har tablet band ho jaata hai.
- **Long token `localStorage` me.** Wahan use page ka koi bhi script padh sakta hai.

Imaandaar page bhi do tabs se ek saath do renewals bhej sakta hai. Kaam par page ek waqt me ek hi ko jaane deta hai, aur kuch services kuch seconds ke andar doosri baar ko maaf kar deti hain. Asli server purani rows saaf bhi karta hai, aur asli database yahi kaam ek `UPDATE … WHERE spent = false` se karta hai.

## Poora solution

[[code-tabs]]
