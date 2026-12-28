## Idea

Size kai jagah chahiye: do pickers me aur har text me, kuch to chaar components neeche hain. Isliye state `Reading` me rehni chahiye, in sabke upar. Props se neeche bhejna ho to raaste ka har component badalna padega, jabki unhe iski zaroorat nahi. **Context** unke paas se nikal jaata hai: upar ka component value deta hai, aur neeche ka koi bhi component use le leta hai.

## Kadam dar kadam

**1. Context banao.** `createContext` components ke bahar hota hai, file me ek baar. Use jo doge wo us component ki value hai jiske upar koi provider nahi hai.

**2. Value do.**

```tsx
<ReadingContext value={{ settings, change }}>{children}</ReadingContext>
```

Value me abhi ki settings hain **aur** unhe badalne ka tareeka bhi. Dono pickers ko doosra hissa chahiye.

**3. Jahan kaam ho wahan padho.** `PrintText` aur `SizePicker` me `useContext(ReadingContext)`. `Reading` ki state nayi hoti hai to context padhne wala har component phir draw hota hai. Beech ke front page aur stories ko kuch jaanna nahi padta.

**4. Ek hissa badlo, baaki rakho.** `{ ...now, ...part }` purani settings me naya size daalta hai.

## Kab lena chahiye?

Ek-do kadam ke liye props zyada saaf hain: dikhta hai ki value kahan se aayi. Context us cheez ke liye sahi hai jo page ka poora hissa saajha karta hai.

## Aam galtiyan

- **Picker me copy.** Ek picker chalao to sab sahi lagta hai. Doosre ko badlaav ka pata hi nahi chalta.
- **Text me `useState(settings.size)`.** Pehli value ek baar li jaati hai, jab text aata hai. Iski jagah har draw par context padho.
- **Sirf size set karna.** Baaki settings shuru wali ho jaati hain.

## Poora solution

[[code-tabs]]
