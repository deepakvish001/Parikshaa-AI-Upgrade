## Idea

`useState` me rakha filter ek tab me jeeta hai aur usi ke saath khatam ho jaata hai. **Address** me rakha filter bheja ja sakta hai, save ho sakta hai, reload ke baad rehta hai aur Back se wapas hota hai. Isliye sach address me hai, aur fields use sirf dikhate aur badalte hain.

`next/navigation` ke teen hooks ye kaam karte hain: `useSearchParams()` query padhta hai, `usePathname()` path deta hai, `useRouter()` naye address par le jaata hai.

## Kadam dar kadam

**1. Dono values se ek address banao.** Khaali `URLSearchParams` se shuru karo aur sirf wo set karo jo khaali nahi hai. Doosra field bacha rehta hai, `page` chala jaata hai, aur khaali field ki koi key nahi rehti.

**2. Push ya replace.** Dono naya address kholte hain. `router.push` history me ek kadam jodta hai, `router.replace` abhi wale kadam ke upar likh deta hai. Har letter ke liye ek baar Back koi nahi dabana chahta, isliye typing replace karti hai. Chunaav aisa kadam hai jise koi wapas lena chahe, isliye wo push karta hai.

**3. Letters mat khone do.** Naya address thodi der baad aata hai, jab server jawab de deta hai. Jo field sirf address dikhata hai wo us pal purane text par laut jaata hai, aur agla letter purane text me judta hai.

```tsx
const [name, setName] = useOptimistic(params.get("q") ?? "");

startTransition(() => {
  setName(value);
  router.replace(addressOf(value, source));
});
```

`useOptimistic` transition chalne tak tumhari value dikhata hai, aur uske baad wo jo address me hai. Isiliye Back aur menu bhi chalte hain, bina kisi extra line ke.

Address ke saath ek `useState` rakhna bhi sahi hai, agar address ke apne aap badalne par tum use le lo.

Kaam par log aksar aakhri letter ke baad koi 200 ms rukte hain, phir server se poochte hain. Isse requests bachti hain; rules wahi rehte hain.

## Aam galtiyan

- **Har key par `push`.** Tab Back ek baar me ek hi letter hatata hai.
- **Sirf ek field se bana address.** `?source=insect` naam ko phenk deta hai.
- **Poori purani query copy kar li.** `page=2` saath aa jaata hai, aur chhoti nayi list me doosra page hai hi nahi.
- **Sirf `useState(params.get("q"))`.** Pehli value ek hi baar padhi jaati hai. Back ke baad list sahi hai, par fields purane shabd dikhate rehte hain.

[[code-tabs]]
