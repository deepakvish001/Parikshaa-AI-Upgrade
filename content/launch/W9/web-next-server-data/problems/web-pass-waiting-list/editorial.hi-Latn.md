## Ek file, do copies

Seedhe Node program me module ek baar load hota hai, aur uske upar ka variable un sabka hota hai jo use import karte hain. Next.js pehle project ko **build** karta hai. Page ek bundle me jaata hai aur route handler doosre me, aur `lib/waiting.ts` dono me copy ho jaati hai. Yaani `names` naam ke do variables hain, dono kaagaz se bhare hue, dono apni jagah sahi. App ek se baat karta hai, page doosra dikhata hai.

Develop karte waqt ek aur wajah hai. Jab bhi tum file save karte ho, wo phir se load hoti hai, aur uske variables khaali se shuru hote hain.

`globalThis` process ka hota hai, bundle ka nahi:

```ts
const shared = globalThis as typeof globalThis & { waiting?: Promise<string[]> };
```

Type batata hai ki hame kaunsi extra field ki ummeed hai. Database ka client bhi isi tarah rakha jaata hai: process ke liye ek, har bundle aur har save ke liye ek nahi, warna database ke connections jaldi khatam ho jaate hain.

## Promise rakho, list nahi

`if (list === undefined) list = await readPaper()` ke beech me ek chhed hai. Jab tak pehla visitor wait karta hai, field abhi khaali hai, isliye doosra bhi kaagaz padhta hai. Dono ko apni-apni list milti hai, aur jo list aakhir me rakhi gayi wahi bachti hai. Doosri par likha naam gaya.

Promise ko **pehle** rakho, kisi ke wait karne se pehle. Tab aisa koi pal nahi hota jisme padhna shuru ho chuka ho aur field khaali ho.

## Failure mat rakho

Fail hua promise fail hi rehta hai. Use waise hi rakh lo to subah ka ek band darwaaza matlab poore din koi list nahi. Isliye ek chhota `catch` field khaali kar deta hai, aur agla visitor phir koshish karta hai. Jo galat waqt par aaya use error hi milta hai, aur ye imaandaari hai.

## Ye kahan tak chalta hai

Ye list ek process ki memory me rehti hai. Restart ke baad wo nahi rehti, aur jo site do machines par chalti hai uski phir do lists hain. Jise tikna hai uske liye database hai. `globalThis` uske client ke liye sahi ghar hai, kisi demo ke counter ke liye, ya chhote cache ke liye.

[[code-tabs]]
