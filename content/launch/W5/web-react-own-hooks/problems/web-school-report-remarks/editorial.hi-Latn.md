## Idea

Hook doosre hooks bula sakta hai, tumhare apne bhi. `useSettled` ko rukna aata hai aur `useLeaving` ko jaana. Remarks ke baare me dono ko kuch pata nahi. `useDraft` unhe jodta hai aur ek rule apna lagata hai: **wahi bhejo jo office ke paas abhi nahi hai**.

## Kadam dar kadam

**1. Ek state.** Text insaan badalta hai, isliye wo state hai. Save hua ya nahi, ye do texts se nikalta hai:

```ts
const [text, setText] = useState(saved);
const status = text === saved ? "Saved" : "Not saved yet";
```

Purane shabdon par lauto, aur status apne aap sahi hai.

**2. Text thehar jaaye tab save karo.**

```ts
const settled = useSettled(text, 1000);

useEffect(() => {
  if (settled !== saved) save(settled);
}, [settled, saved, save]);
```

Shuru me dono ek jaise hain, isliye kuch nahi jaata. Save ke baad page naya `saved` deta hai, dono phir ek jaise, aur effect shaant. `save` har draw me naya function hai, isliye effect baar-baar chalta hai. Isse nuksaan nahi: faisla comparison karta hai, chalne ki ginti nahi.

**3. Aakhri shabd mat khoo.**

```ts
useLeaving(() => {
  if (text !== saved) save(text);
});
```

Yahan `text` chahiye, `settled` nahi, jo ek second purana ho sakta hai. `useLeaving` sabse naya job leta hai, isliye use sabse naya text dikhta hai. `useSettled` jaate waqt apna timer hata deta hai, aur doosra save nahi aata.

Page `key={pupil}` se har pupil ko apna component deta hai. Jaate waqt jo `save` chalta hai wo usi pupil ka hai jo khula tha.

## Aam galtiyan

- **`text` ke har badlaav par save.** Office ko `Asha: R`, `Asha: Re`, `Asha: Rea` milta hai, har key par ek line.
- **Sirf rukna.** Second ke andar doosra pupil chuno: timer hat jaata hai, jaisa hona chahiye, aur remark kho jaata hai.
- **Comparison ke bina `useLeaving(() => save(text))`.** Imran ko bas dekhne se `Imran: Good at maths` ek baar aur chala jaata hai.
- **Comparison ki jagah flag `changed`.** Kuch likho aur phir hata do: settled text kabhi badla hi nahi, flag koi neeche nahi karta, aur page hamesha `Not saved yet` kehta hai.

## Poora solution

[[code-tabs]]
