## Idea

Is page par do din hain: ek jo user **chahta** hai aur ek jo **dikh raha** hai. Buttons pehle wale ke saath turant chalte hain. Heading aur table doosre ke saath chalte hain, aur wo tabhi badal sakta hai jab uska data aa jaaye.

## Kadam dar kadam

**1. Sirf answer nahi, promise ko sambhalo.** Component ke bahar ek `Map` har din ka ek promise rakhta hai. Doosri baar wahi promise milta hai, jiska answer aa chuka hai, isliye koi request nahi jaati. Use bahar rehna bhi zaroori hai: jo component pehli baar wait kar raha ho wo apni state kho deta hai, aur hamesha maangta rahega.

**2. Use `use` se padho.**

```tsx
const { name, tides } = use(tidesOf(day));
```

Jab tak promise khula hai, React upar wale `Suspense` ka `fallback` dikhata hai. Pehli baar kholne ka text wahi hai. Heading aur rows ek hi answer se aate hain, isliye alag-alag baat nahi keh sakte.

**3. Dikhne wala din transition me badlo.**

```tsx
setWanted(day);
startTransition(() => setShown(day));
```

Transition ke bina `Suspense` purani table chhupa kar phir fallback dikha dega. Transition me React nayi sheet peeche taiyaar karta hai, purani ko page par rehne deta hai, aur tab tak tumhe `waiting` deta hai. Next day do baar dabao to naya update purane ki jagah le leta hai, isliye der se aaya Tuesday, Wednesday ko nahi hata sakta.

## Ek aur tareeka

`useDeferredValue(wanted)` doosri state ke bina dikhne wala din deta hai. Effect bhi chalta hai: purani table state me rakho, answers din ke hisaab se rakho, aur cleanup ko batane do ki ye answer ab nahi chahiye.

## Aam galtiyan

- **Heading chahe hue din se, rows dikhte din se.** Kuch der ke liye Monday ki tides "Tuesday" ke neeche hoti hain: naav ke liye khatarnaak.
- **`use(askForDay(day))`.** Har drawing naya promise banati hai, isliye ye kabhi khatam nahi hota.
- **Dikhte din se ginna.** Do baar dabaya Next day sirf ek din badhta hai.
- **Effect me cleanup nahi.** Aakhri answer jeetta hai, aakhri press nahi.

## Poora solution

[[code-tabs]]
