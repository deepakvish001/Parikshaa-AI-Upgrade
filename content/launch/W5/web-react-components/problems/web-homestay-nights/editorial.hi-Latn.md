## Idea

Page bahut kuch dikhata hai: mahina, nishaan, disabled din, price. Inme se state sirf do hain: **current din** aur **stay**. Baaki sab drawing ke waqt nikala jaata hai. Jo rakha hi nahi, wo `Escape` ya mahina palatne ke baad galat nahi ho sakta.

## Kadam dar kadam

**1. Ek function jaanta hai ki stay kya hai.**

```tsx
for (let day = arrival; day < departure; day = addDays(day, 1)) nights.push(day);
```

`<` hi poora rule hai: departure ka din raat nahi hai. Ginti, price aur booked raaton ka test, teeno yahi list lete hain.

**2. Khula arrival sawaal badal deta hai.** `from` wo arrival hai jo abhi departure ka intezaar kar raha hai, warna `null`.

```tsx
const canChoose = (day: Day) => (from !== null && day > from ? nightsOf(from, day).every(isFree) : isFree(day));
```

Departure ke liye uske pehle ki saari raatein free honi chahiye. Arrival ke liye uski apni raat. Isliye booked din abhi disabled ho sakta hai aur ek choice ke baad mumkin. `aria-disabled` aur `choose` ek hi function se poochte hain.

**3. Preview state nahi hai.** Jab tak `from` hai, stay current din par khatam hota hai, agar wo din chuna ja sakta hai. Uske baad wo asli departure par khatam hota hai.

```tsx
const end = from === null ? stay?.departure : current > from && canChoose(current) ? current : null;
```

**4. Mahina bhi state nahi hai.** `weeksOf(current)` current din ka mahina draw karta hai, isliye kinare ke paar arrow grid ko apne aap palat deta hai.

**5. Pehle draw, phir focus.** Agle mahine ka din abhi page me nahi hai. `flushSync` React se turant draw karwata hai, aur phir `focus()` ko wo mil jaata hai. Mahine ke buttons sirf current din set karte hain, isliye focus unhi par rehta hai.

## Aam galtiyan

- **Departure ka din bhi free maangna.** Tab koi us din jaa nahi sakta jis din doosra guest aata hai, aur ek free raat khaali reh jaati hai.
- **Sirf dono kinare test karna.** Guest 14 se 19 April chunta hai aur 16 ko booked kamre me sota hai.
- **Preview ki apni state.** Mahine ka button current din badalta hai par preview nahi, aur nishaan galat ho jaate hain.
- **Drawing se pehle focus.** Mahine ke andar ye chalta hai. Kinare par focus purane cell par reh jaata hai, jo ab doosra din dikhata hai.

## Poora solution

[[code-tabs]]
