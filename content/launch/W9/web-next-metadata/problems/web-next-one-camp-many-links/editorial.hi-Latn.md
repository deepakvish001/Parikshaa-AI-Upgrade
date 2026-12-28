## Title jo camp ko jaanta hai

`metadata` ek constant hai, file ke har address ke liye wahi. Title data par depend kare to uski jagah `generateMetadata` export karo. Use page wale hi `params` milte hain, yahan bhi promise, aur wo usi tarah ka object lautata hai. Ek file me dono me se ek hi hota hai, dono kabhi nahi.

## Do poochhne wale, ek read

Next.js `generateMetadata` aur page ko alag-alag call karta hai, aur dono ko camp chahiye. `fetch` ho to Next.js khud use ek bana deta hai. Hamare apne read ko nahi. React ka `cache(getCamp)` ye karta hai: slug ke saath pehla call read shuru karta hai, aur doosre ko wahi promise milta hai.

Asli baat ye hai ki wo **kitni der** yaad rakhta hai: ek request tak. Agla visitor naya read karta hai aur badla hua din dekhta hai. Module me rakha `Map` bhi dono calls ko jod deta hai, par use koi kabhi khaali nahi karta. Server dobara shuru hone tak wo purana din dikhata hai.

`cache` arguments ko milata hai, isliye use seedha slug do. Wahin banaya gaya object har baar naya hota hai.

## Asli address

`?from=poster` se page par kuch nahi badalta. `alternates.canonical` batata hai ki kaunsa address gina jaaye, aur search saari visits ko wahin jod deta hai. Path kaafi hai, kyunki layout ka `metadataBase` site ka address aage laga deta hai.

[[code-tabs]]

## Camp jo hai hi nahi

Na milne wala camp `generateMetadata` ke saamne bhi aata hai, aur wahan `camp.town` throw karega. Dono me `notFound()` call karo.
