## Teen caller, ek read

Layout page ko person nahi de sakta: Next.js me layout apne `children` ko koi props nahi deta. Isliye har jagah khud poochti hai. Ye achha code hai, bas dobara poochne ka kharcha nahi hona chahiye.

React ka `cache` yahi karta hai. Wo function ko lapet leta hai aur jawab ko **ek server render ke liye** yaad rakhta hai. Pehla caller read shuru karta hai, aur baaki sabko wahi promise milta hai, chahe read abhi chal hi raha ho. Page poora hote hi ye yaad mit jaati hai.

`cache` ek hi baar call hota hai, file ke upar. Component ke andar, ya teen files me alag alag call karo, to har baar nayi yaad banti hai, aur phir wahi teen reads.

## Kahan galti hoti hai: file ka variable

`person ??= load()` se bhi ek hi read hota hai, aur ek tester ke saath sab perfect dikhta hai. Lekin module tab tak rehta hai jab tak server chalta hai, aur sabke kaam aata hai. Irfan site kholta hai aur padhta hai "Good morning, Meera Joshi".

Sirf chalte hue read ko share karna aur bura hai, kyunki galti bahut kam dikhti hai. Wo tab hoti hai jab do log usi 80 ms me poochein: tumhare laptop par kabhi nahi, asli readers ke saath roz subah nau baje. Cookie wala `Map` naam alag rakhta hai, lekin use kabhi pata nahi chalta ki session khatam ho gaya, aur wo badhta hi jaata hai.

[[code-tabs]]

## Ye bhi jaan lo

`cache` tab kaam karta hai jab page draw ho raha ho. Server actions aur route handlers me wo kuch yaad nahi rakhta, isliye wahan har call store ko padhta hai. Aur ise `unstable_cache` se mat milao, jo ek jawab sab visitors ke liye rakhta hai: headlines ke liye sahi, naam ke liye galat.

Teams aam taur par `currentPerson` aur us par tike checks ko ek chhoti file me rakhti hain, jise aksar data access layer kehte hain.
