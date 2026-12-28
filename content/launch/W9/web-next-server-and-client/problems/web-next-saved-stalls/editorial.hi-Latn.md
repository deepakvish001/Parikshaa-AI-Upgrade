## Idea

`"use client"` ka matlab "sirf browser me" nahi hai. Server HTML ke liye component ko ek baar banata hai, aur wahan na `window` hai na `localStorage`. Browser me React use phir banata hai aur apne roop ko screen par pehle se maujood HTML se jodta hai. Ise **hydration** kehte hain, aur ye tabhi chalta hai jab dono roop ek jaise hon.

Isliye pehle roop me aisi koi cheez nahi honi chahiye jo sirf browser jaanta hai. Uski sahi jagah effect hai: effects server par kabhi nahi chalte, aur browser me pehle roop ke baad chalte hain.

| Kab | Kahan | `saved` |
|---|---|---|
| HTML banta hai | server | `[]` |
| pehla roop | browser | `[]`, wahi |
| effect | browser | store se padha |
| agla roop | browser | saved stalls |

## Kadam dar kadam

**1. Khaali se shuru karo**, jaise server karta hai.

**2. Effect me padho**, ek baar:

```tsx
useEffect(() => {
  const kept = localStorage.getItem(KEY);
  if (kept) setSaved(JSON.parse(kept));
}, []);
```

**3. Wahin likho jahan badlaav hota hai**, yaani press me. Store me sirf text rehta hai, isliye list `JSON.stringify` se hokar jaati hai:

```tsx
setSaved(next);
localStorage.setItem(KEY, JSON.stringify(next));
```

React ke bahar ke stores ke liye React me ek hook bhi hai, `useSyncExternalStore`. Wo ek function browser ki value ke liye leta hai aur ek server ki value ke liye. Kaam par wo aksar kisi taiyaar hook ke andar milega. Wo doosre tab me hua badlaav bhi pakad sakta hai.

## Aam galtiyan

- **`useState` ki shuruaati value me `localStorage`.** Use server bhi chalata hai. Ye page build ke waqt banta hai, isliye build ruk jaati hai.
- **Wahi cheez `typeof window === "undefined"` ke saath.** Build ho jaati hai aur pehli visit theek lagti hai. Doosri visit par browser ke pehle roop me saved stalls hain aur server ke roop me nahi: hydration error.
- **Aisa effect jo har badlaav par `saved` likhta hai, aur padhne wale se pehle khada hai.** Wo shuru me bhi chalta hai, jab `saved` abhi khaali hai, aur store saaf kar deta hai.
- **Sirf save karna likha, hatana nahi.** Page dobara kholne par stall wapas aa jaata hai.

[[code-tabs]]
