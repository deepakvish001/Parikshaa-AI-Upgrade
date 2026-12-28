## Idea

Button ye nahi kehta ki can kaise badle. Wo sirf batata hai ki **kya hua**: `{ type: "poured", litres: 5 }`. Ek function saare rules jaanta hai aur abhi wale can se agla can banata hai. Aise function ko **reducer** kehte hain. Page ise `useReducer(nextCan, start)` se React ko deta hai.

## Kadam dar kadam

**1. Har action ka ek case.** `switch (action.type)` se TypeScript har case me jaanta hai ki action me kya hai. `"emptied"` me litres hain hi nahi, isliye galti se use bhi nahi kar sakte.

**2. Pehle dekho sach me kitna hilta hai.**

```ts
const fits = Math.min(action.litres, can.holds - can.litres);
```

Naye litres, likhi hui line aur din ki sale, sab isi ek number se nikalte hain. Isliye wo aapas me kabhi alag nahi bolte.

**3. Can ki copy lo, phir ek hissa dobara likho.** `{ ...can, litres: 0, last: "Emptied" }` me naam, round aur sale bache rehte hain.

## Kya `useState` kaafi nahi?

Aksar hota hai. Ek akeli value ke liye, jaise text field ya khula menu, `useState` chhota aur saaf hai. Reducer tab kaam aata hai jab

- ek ghatna kai values saath badalti hai, jaise ek sale `litres`, `soldToday` aur `last` badalti hai;
- kai buttons ek hi state par chalte hain, aur rules ek jagah hone chahiye;
- tum rules ko bina page ke padhna ya test karna chahte ho. `nextCan` ek seedha function hai.

## Aam galtiyan

- **Limit ki jagah `40` likhna.** Ek can ke liye sahi, doosre ke liye galat. Limit `can.holds` hai.
- **Poora pour mana kar dena.** Jab 12 L nahi aate, tab bhi 8 L aa jaate hain.
- **Jitna maanga utna ginna.** Jo do litre kam pade, wo bike nahi.
- **Can ko shuru se banana.** Jo likhna bhool gaye wo kho jaata hai, jaise round.

## Poora solution

[[code-tabs]]
