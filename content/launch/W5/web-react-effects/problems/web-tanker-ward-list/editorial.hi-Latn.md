## Idea

Page gol-gol ghoom raha hai. Effect office ko call karta hai, jawab state me jaata hai, state component ko phir draw karti hai, aur draw ek naya `question` banata hai. React use pichhle wale se milata hai. `{ ward: "Ward 4", bigOnly: false }` aur doosra `{ ward: "Ward 4", bigOnly: false }` ek hi object nahi hain, chahe andar wahi likha ho. Isliye list badal gayi, effect chala, aur office me phir ghanti baji.

Effect ko us par depend karna chahiye jisse sawaal banta hai, us dabbe par nahi jisme wo aata hai.

## Kadam dar kadam

**1. Socho ki naya sawaal kya hai.** Doosra ward, ya doosra tick. Dono saadi values hain, text aur `true` ya `false`, aur unhe React unki value se milata hai.

**2. Object effect ke andar banao.**

```tsx
useEffect(() => {
  askOffice({ ward, bigOnly }).then(setTrips);
}, [ward, bigOnly]);
```

Naya jawab page draw karta hai, dono values pehle jaisi hain, aur effect aaram karta hai. Chakkar toot gaya.

**3. Street ko bahar rakho.** Trips to aa chuki hain. Unme se kaun si dikhani hain ye `trips` aur `street` se nikalta hai, isliye draw me hi nikaal lo. Na effect chahiye, na call.

Office sawaalon ke order me jawab deta hai. Asli network par purana jawab sabse baad me aa sakta hai, aur uske liye alag guard chahiye.

Yahi chakkar tab bhi hota hai jab object ki jagah component me bana array ya function ho, aur tab bhi jab list ho hi nahi.

## Aam galtiyan

- **Khaali list `[]`.** Panel 1 par rehta hai, jo sahi lagta hai. Par naye ward ka sawaal kabhi nahi jaata, aur uske naam ke neeche purani streets khadi rehti hain.
- **Trips tabhi set karna jab wo alag hon.** Chakkar ek phera zyada lekar rukta hai: panel 2 kehta hai jahan 1 hona chahiye, aur street field ka har letter phir ek call hai.
- **Sawaal ke liye `useMemo`, par ek value chhooti hui.** Sirf `[ward]` ho to tick badalta hai, sawaal nahi.
- **Street list me.** Chhe letters, chhe calls, aur chhe baar wahi jawab.

## Poora solution

[[code-tabs]]
