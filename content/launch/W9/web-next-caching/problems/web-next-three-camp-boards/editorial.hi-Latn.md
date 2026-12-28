## Teen waqt

Page me aisa kuch na ho jise visitor chahiye, to Next.js use **ek hi baar** banata hai, site build hote waqt, aur bani hui HTML deta rehta hai. Yahi asli rule hai, baaki sab isse hatkar hai.

- **Ek baar, build ke waqt.** Rules kabhi nahi badalte, isliye page ko koi line nahi chahiye. Galti wahi line thi jo wahan likhi thi. Log ise SSG kehte hain.
- **Kuch der baad phir.** `export const revalidate = 3600` page ko ek ghante rakhta hai. Uske baad agle visitor ko rakha hua hi turant milta hai, aur peeche aane walon ke liye naya banta hai. Ye ISR hai. Header `s-maxage=3600` raaste ke har cache ko yahi batata hai.
- **Har visit par.** `export const dynamic = "force-dynamic"` se page tab banta hai jab koi maange. Ye SSR hai.

## Queue ruki kyun thi

`readWaiting()` camp ka register dekhta hai, par Next.js ko nahi pata ki ye register badalta hai. Use aisa page dikha jo na cookie padhta hai, na header, na search text, aur usne use build ke waqt `3` ke saath bana diya. `cookies()`, `headers()` aur `searchParams` page ko khud visitor tak rok dete hain. Inme se kuch use na karo aur phir bhi taaza chahiye, to kehna padta hai: `force-dynamic` se, ya `next/server` ke `await connection()` se, jo code ki ek jagah par yahi kehta hai.

Bahut logon ko ye asli site par hi pata chalta hai, kyunki `next dev` har page har visit par banata hai.

[[code-tabs]]

## Chhota matlab live nahi

`revalidate = 1` "abhi" jaisa lagta hai. Par ek shaant ghante ke baad pehle visitor ko ek ghanta purana page milta hai, aur naya sirf agle ko. Jo number sahi hona hi chahiye, uske liye kuch mat rakho.

## Naya tareeka

`cacheComponents` ke saath ye exports nahi hote. Wahan function `"use cache"` aur `cacheLife("hours")` kehta hai, aur jo visitor ka intezaar karta hai wo `<Suspense>` me hota hai. Teeno waqt wahi rehte hain. Is chapter ke aage ke problems me ye aata hai.
