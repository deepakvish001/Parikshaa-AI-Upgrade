## Idea

Weight React ka nahi hai. Use scale badalta hai, aur React ko iski khabar nahi milti. Jo hissa use dikhata hai use teen cheezein chahiye: value padhna, har badlav ki khabar sunna, aur ant me sunna band karna. `useSyncExternalStore` teeno karta hai.

## Kadam dar kadam

**1. Batao ki hisse ko kya jaanna hai.** Do chhote functions scale ko padhte hain aur number ya text dete hain:

```tsx
const kgNow = () => read().kg;
```

React aise function ko baar-baar bulata hai aur jawabon ko `Object.is` se milata hai. Barabar number matlab kuch nahi badla. `read()` ka object har baar naya hai, isliye wo kabhi barabar nahi hoga.

**2. Scale ke saath chalo.** Har hissa ye khud karta hai, ek hi source se:

```tsx
const kg = useSyncExternalStore(subscribe, kgNow);
```

Subscribe karne ke baad hook ek baar aur dekhta hai. Isliye pehli drawing aur sunne ke beech ka badlav khota nahi, aur dhool gayab ho jaati hai.

**3. Handler me seedha padho.** Press abhi hota hai, isliye wahan `kgNow()` theek hai. Draw karna alag hai: jo draw hota hai use sunna padta hai.

Effect se bhi ho jaata hai: phir se padho, subscribe karo, aur band karne wala function lautao. Tab value state me ek copy hai, aur teeno kadam tumhe khud yaad rakhne hain.

## Aam galtiyan

- **Doosri nazar nahi.** `useState` ne 40 kg liya, scale 0 par gaya, aur uske baad hi effect ne subscribe kiya. `40 kg` aur `steady` pehli trolley aane tak wahin rehte hain.
- **Ant nahi.** Display hat chuka hai, aur scale ab bhi kehta hai `Listeners: 4`. Wapas lao, to 8 ho jaate hain.
- **Ek hissa sirf padhta hai.** Slip desk draw hote waqt `stateNow()` bulata hai. Tab dhool wahin thi, `steady`. Use dobara koi draw nahi karta, isliye orange `moving` ke paas bhi uska button chalta hai.
- **Poora object snapshot me.** React ko har nazar me badlav dikhta hai, wo baar-baar draw karta hai aur error ke saath ruk jaata hai. Page khaali rehta hai.

## Poora solution

[[code-tabs]]
