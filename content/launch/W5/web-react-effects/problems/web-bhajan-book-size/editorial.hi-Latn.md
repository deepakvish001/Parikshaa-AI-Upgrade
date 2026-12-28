## Idea

State utni hi der rehti hai jitni der uska component. Book band hui to size aur tick gaye. `localStorage` browser ka hai aur bana rehta hai. Isliye do kaam chahiye: nayi book shuru ho to usse ek baar padhna, aur choice jab bhi badle tab usme likhna.

## Kadam dar kadam

**1. Pehle draw se pehle padho.** `useState` function bhi leta hai. React use naye component ke pehle draw ke liye bulata hai, phir kabhi nahi:

```jsx
const [size, setSize] = useState(keptSize);
const [night, setNight] = useState(() => localStorage.getItem("book-night") === "true");
```

Pehli hi tasveer sahi hai. Kuch bhi Normal se Large par nahi koodta.

**2. Padhi hui cheez par bharosa mat karo.** Wo `null` ho sakti hai, ya kisi purane version ka word. `keptSize` sirf hamare teen sizes ko aane deta hai:

```jsx
return sizes.includes(kept) ? kept : "normal";
```

**3. Badlav ke baad likho.** Storage React ke bahar hai, isliye ek effect use saath rakhta hai:

```jsx
useEffect(() => {
  localStorage.setItem("book-size", size);
  localStorage.setItem("book-night", String(night));
}, [size, night]);
```

Dono values list me hain, isliye kisi ek ka badlav bhi rakha jaata hai. Yahan dono handlers me likhna bhi utna hi sahi hai.

## Aam galtiyan

- **Normal se shuru karna aur doosre effect me padhna.** Effects upar se neeche chalte hain. Pehla `normal` likh deta hai, rakhe hue `large` ke upar, aur doosra phir `normal` hi padhta hai. Nayi book hamesha pehle din jaisi hoti hai.
- **`Boolean(localStorage.getItem("book-night"))`.** Storage me sirf text rehta hai, aur text `"false"` khaali nahi hai, isliye wo true gina jaata hai. Hataya hua tick laut aata hai. `"true"` se compare karo.
- **Kisi bhi word ko size maan lena.** `huge` ke saath koi button daba nahi hota, aur song par aisi class hoti hai jise koi style nahi jaanti.
- **Dono me se ek hi rakhna.** Size sahi hai aur page phir chamak raha hai.

## Poora solution

[[code-tabs]]
