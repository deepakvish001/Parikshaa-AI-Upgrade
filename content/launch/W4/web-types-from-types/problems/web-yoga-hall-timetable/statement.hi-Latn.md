**`week.ts` theek karo**, yaani yoga hall ka hafte ka plan, jahan din ke do slots hain aur naam `Mon morning` jaisa hai. Plan haath se likha gaya hai, koi bhi text naam ban jaata hai, aur Meera ki Thursday subah ki class `Free to book` dikhti hai. Baaki files fixed hain.

- `SlotKey` ek din, ek space aur ek slot hai, `hall.ts` ke `Day` aur `Slot` se bana: 14 naam.
- `plan` apni das entries rakhta hai, sahi naamon ke neeche. Galat naam error hona chahiye. Phir bhi plan ko har value pata rehni chahiye: `main.ts` `plan["Sat morning"].teacher` bina kisi jaanch ke padhta hai.
- `ask(key)` deta hai `Free to book` jab kuch planned nahi, `Closed`, ya class, jaise `Farhan, mats left: 6`. `0` mats bachi hon to `Meera, full`.
- `freeSlots()` wo naam deta hai jinme kuch planned nahi, din ke order me, morning pehle, evening baad me. Closed ya full free nahi hai. Inhe nikaalo: `week.ts` me **kisi free slot ka naam nahi** hona chahiye.

`rules.ts` me aisi lines hain jo mana honi chahiye, har ek `@ts-expect-error` ke neeche. Koi nikal gayi to wo comment khud error hai, aur Submit pass nahi hota. `week.ts` me `any` mat lagao, aur `as const` ke alawa koi `as` nahi.

**Example.** `Thu` aur `morning` poochho: `Thu morning: Meera, mats left: 9`. Hafte ka pehla free slot `Tue evening` hai.
