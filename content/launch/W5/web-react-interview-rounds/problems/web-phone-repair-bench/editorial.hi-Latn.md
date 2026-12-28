## Idea

Haath me liya hua phone abhi move nahi hua hai. Agar har arrow board ko badalta hai, to Escape, Undo aur bench ki ginti, har ek ko alag se theek karna padta hai. Isliye do cheezein alag rakho: **saved board, aur wo jagah jahan haath wala phone rakha jaayega**. Page pehle ke upar doosre ko rakhkar dikhata hai.

## Kadam dar kadam

**1. Ek chhota shape.** `Spot` matlab ek phone, uski list aur jagah. Saara khiskana ek hi function karta hai:

```tsx
putAt(board, spot) // the board with this one phone at that spot
```

**2. Page wala board nikaala jaata hai.**

```tsx
const shown = held === null ? saved : putAt(saved, held);
```

Arrow sirf `held` badalta hai. Escape bas `setHeld(null)` hai. Rakhne par `putAt(saved, held)` save hota hai.

**3. Jagah `shown` par gino.** Wahan haath wala phone apni purani list chhod chuka hai, isliye full bench se uthaya phone wapas ja sakta hai.

**4. Undo spots rakhta hai, boards nahi.** Har move se pehle likh lo ki phone kahan tha. Undo aakhri note ke saath `putAt` bulata hai. Baad me jude phone ko kuch nahi hota. Purani aur nayi jagah ek hi ho to kuch mat likho.

**5. Focus page banne ke baad.** Doosri list me card ek naya element hai, aur purana wala focus apne saath le gaya. Handler phone ki id likh leta hai, aur ek layout effect us handle par focus karta hai. Aakhri Undo bhi yahi raasta leta hai, kyunki uska button ab disabled hai.

## Aam galtiyan

- **Saved board par jagah ginna.** Full bench apne hi phone ko mana kar deti hai.
- **History me poore boards.** Undo baad me aaye job ko bhi hata deta hai.
- **Har arrow ek move.** Tab Undo ek-ek arrow karke peeche jaata hai.
- **Focus ke liye koi jagah nahi.** Aakhri move ke baad Undo disabled hai, aur agli key kahin nahi jaati.
- **Space ko do baar sambhalna.** Button khud Space aur Enter ko click bana deta hai. Sirf arrows aur Escape ko suno.

## Interview me

State ke liye das minute lo aur use bolkar batao: saved, held, moves. Pehle `putAt` aur Send on likho, kyunki unse board jaldi chalta dikhta hai. Phir uthana, arrows aur Escape, phir Undo. Form aur aakhri Undo ke baad ka focus aakhir ke liye chhodo, par lists ke beech ka focus arrows chalte hi test karo. Interviewer dekhta hai ki tum kitna kam yaad rakhte ho, aur kya tum bina kahe full bench try karte ho.

## Poora solution

[[code-tabs]]
