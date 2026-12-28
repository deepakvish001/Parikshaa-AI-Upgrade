## Idea

Number ek baar banta hai, file me sabse upar, aur neeche phir chahiye hota hai, kisi route me ya `404` me. Use aisi jagah chahiye jo **sirf isi request** ki ho. Express ke paas wo hai: `res.locals`, ek khaali object jo har request ke liye naya hota hai aur function se function tak uske saath chalta hai.

## Ek-ek kadam

**1. Banao, rakho, likho.** Ek middleware Node ke apne `node:crypto` ke `randomUUID()` se number banata hai, use `res.locals.requestId` me rakhta hai, header set karta hai aur `next()` call karta hai.

**2. Ise sabse pehle rakho.** `express.json()` bhi ek middleware hai. Body tooti ho to wo request ko hamesha ki tarah aage nahi bhejta: Express turant `400` de deta hai. Jo uske neeche hai wo chala hi nahi, isliye number uske upar hona chahiye.

**3. Kaam me lo.** Route aur errors `res.locals.requestId` padhte hain. Complaint usi ke saath rakhi jaati hai, isliye baad ka `GET` JSON me purana number dikhata hai aur header me apna.

## Aam galtiyan

- **File ke upar `let requestId`.** Poore server ke liye aisa ek hi variable hota hai. Jab tak pehli request `nextNumber()` ka intezaar karti hai, doosri usme apna number likh deti hai, aur pehli complaint galat number ke saath rakhi jaati hai. Apni machine par akele chalane se ye kabhi nahi dikhta.
- **Route me phir se `randomUUID()`.** Wo ek doosra number hai, jo kisi header se match nahi karta.
- **Jaate-jaate har JSON me number jodna.** Tab baad me padhi gayi complaint us `GET` ka number dikhati hai, aur desk galat request dhoondhti hai.
- **Shuru me banaya hua ek number.** Wo server ka naam hai, request ka nahi.

## Poora solution

[[code-tabs]]

Yahan counter bhi chalta hai, par har restart ke baad wo phir 1 se shuru hota hai, aur tab do requests ka number ek hi ho jaata hai.
