## Idea

Ginna aasaan hai: fixed minute, jaise pehle problem me. Mushkil sawaal do hain: ginti **kahan** rehti hai aur **kiski** hai. Use wahan rehna hai jahan dono servers dekh sakein, aur aisi cheez se judna hai jise caller khud badal na sake.

## Ek-ek kadam

**1. Har ginti ki ek key.** Key batati hai ki kaun sa rule aur kaun sa caller: `login, address 203.0.113.7`. Rule na ho to das searches login ki ginti kha jaayengi. `person` aur `address` words dono tarah ke callers ko alag rakhte hain.

**2. Pehle jodo, phir dekho.** Ginti padhna aur wapas likhna do kadam hain, aur beech me intezaar hai. Ek hi pal ki baarah requests sab 0 padhti hain, aur sab nikal jaati hain. Database ye ek kadam me kar sakta hai:

```js
const count = await add(key, endsAt);
if (count > rule.limit) { /* 429 */ }
```

Ab har request ko apna number milta hai, wo kisi bhi server par ho. MongoDB me ye `findOneAndUpdate` hai, `$inc` ke saath, ant ke liye `$setOnInsert`, aur `upsert: true`; purane documents hatane wala index (TTL) safai karta hai.

**3. Kis par bharosa.** `X-Forwarded-For` baaki headers jaisa hi hai: caller usme kuch bhi likhkar bhej sakta hai. Hamara proxy use mitata nahi, jo address use sach me dikhta hai wo daayein jod deta hai. Isliye daayein se gino, utni jagah jitne hamare proxies hain:

```js
return seen.at(-PROXIES) || own;
```

Proxy hai hi nahi, to header hamare kisi ne nahi likha, isliye use padha hi nahi jaata.

**4. Vyakti ya address?** Ek address bahut log baant-te hain: hostel, office, poora mobile network. Isliye signed-in vyakti ko vyakti ki tarah gino. Login par abhi koi pehchana nahi gaya, to wahan address se kaam chalana padta hai. Ye sirf ek deewar hai: agla problem account ke hisaab se ginti jodta hai.

## Aam galtiyan

- **List ka pehla address.** Caller har baar naya likhta hai aur uski koi limit hi nahi rehti. Express me `app.set("trust proxy", true)` yahi karta hai; uski jagah apne proxies ka **number** do, tab `req.ip` sahi hota hai.
- **Server ke andar `Map`.** Do servers ho to sabko dugna milta hai, aur restart sab kuch wapas de deta hai.
- **`endsAt` seconds me.** Database samajhta hai ki row kab ki khatam ho gayi, aur har ginti 1 se shuru hoti hai.

Ye bhi tay karo ki database band ho to kya hoga: sabko jaane do, ya kisi ko nahi? Search ke liye zyada log pehla chunte hain, login ke liye is par baat honi chahiye.

## Poora solution

[[code-tabs]]
