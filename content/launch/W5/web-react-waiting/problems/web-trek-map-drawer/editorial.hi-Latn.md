## Idea

File ke upar `import TrailMap from "./trail-map"` ka matlab hai: ye page map ke bina shuru nahi ho sakta. `import("./trail-map")`, yaani ek call ki tarah, ka matlab hai: ise abhi laao, aur aa jaye to batao. React aisa promise lekar uska ek component bana sakta hai, jise tum kisi bhi doosre component ki tarah use karte ho.

## Kadam dar kadam

**1. Fetch se component banao.**

```tsx
const TrailMap = lazy(fetchMap);
```

Ye line kuch fetch nahi karti. React `fetchMap` ko tab bulata hai jab use pehli baar `<TrailMap />` draw karna hota hai, aur ye drawer khulne par hota hai. Jawab wo apne paas rakhta hai, isliye baad me wahi file kaam aati hai.

**2. Batao ki tab tak wahan kya dikhe.**

```tsx
<section className="drawer" aria-label="Map">
  <Suspense fallback={<p role="status">Unrolling the map…</p>}>
    <TrailMap />
  </Suspense>
</section>
```

Jab tak `Suspense` ke andar kuch taiyaar nahi, React uski jagah `fallback` dikhata hai. Jo bahar hai, use wo nahi chhoota. Isliye `Suspense` ki jagah tay karti hai ki page ka kitna hissa wait karega. Yahan wo drawer ka andar hai, aur bas.

**3. `lazy` wali line component ke bahar rakho.** Notes ka har letter `TrekPage` ko phir se draw karta hai. Andar likha `lazy` har baar naya lazy component banata. React ke liye uski file abhi aayi nahi hai, isliye map ki jagah waiting text aa jaata hai aur file phir se fetch hoti hai, har ek letter par. Bahar wo line ek hi baar chalti hai, jab file padhi jaati hai.

## Aam galtiyan

- **Component ke andar `lazy`.** Sab theek lagta hai, jab tak pehla letter na likha jaye.
- **Poore page ke chaaron taraf `Suspense`.** Map to aa jaata hai, par tab tak din aur notes gayab ho jaate hain.
- **Upar `const file = fetchMap()`.** Page khulte hi call ho jaati hai, chahe kisi ko map chahiye ya nahi.
- **Drawer ke effect me fetch karna.** Drawer band hote hi hat jaata hai, aur jo use yaad tha wo bhi. Agli baar kholne par phir fetch hota hai.

## lazy ke bina

State se bhi ho jaata hai: component ko `TrekPage` me rakho, drawer ke upar, aur pehle press par fetch karo. Do baaton ka dhyaan rakho: `setMap(() => file.default)` likho, kyunki setter ko diya hua function React bula leta hai, aur ye yaad rakho ki tum maang chuke ho, sirf ye nahi ki map aa gaya.

## Poora solution

[[code-tabs]]
