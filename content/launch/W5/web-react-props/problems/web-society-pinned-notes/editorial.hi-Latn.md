## Idea

Kuch components frame hote hain. Frame ko apna border, apna pin aur apna title pata hai, par ye nahi pata ki usme kya rakha jayega. Isliye parent content ko tags ke beech likhta hai, aur React use prop `children` bankar de deta hai. Frame bas ye tay karta hai ki wo kahan rahega.

## Kadam dar kadam

**1. Ise brackets me lo,** title ke saath:

```jsx
export default function PinnedNote({ title, children }) {
```

Naam `children` tay hai. Ise React bharta hai, parent ise attribute ki tarah nahi likhta.

**2. Ise iski jagah rakho.** Bas ek line, title ke neeche:

```jsx
<h2>{title}</h2>
{children}
```

Aur kuch nahi karna. `children` ek paragraph ho sakta hai, ek list, ya ek ke baad ek kai elements. React sab bana deta hai. Note ke andar note bhi isi tarah chalta hai, kyunki wo bhi tags ke beech rakha ek component hi hai.

"Dinner on the roof" ka button board ka hai. Tumhare component ko uska pata bhi nahi chalta, phir bhi wo chalta hai, kyunki tumne page par asli element rakha hai, uske text ki copy nahi.

`{children}` ke bahar ek `<div>` bhi theek hai. `<p>` mat lagao: HTML uske andar list ya doosra `<p>` nahi maanta. Ye page phir bhi sahi dikhega, par development ke samay React warning deta hai.

## Aam galtiyan

- **`String(children)`.** Children elements hain, text nahi. Text banane par element `[object Object]` padha jaata hai.
- **Title ke upar.** `{children}` wahin aata hai jahan tum likhte ho, isliye lines ka order hi page ka order hai.
- **Sirf pehla.** Kai elements hon to `children` ek list hota hai. `children[0]` dinner wala vaakya dikhata hai aur button kho deta hai. Poora ka poora rakho.
- **Do baar.** `{children}` ek `<div>` me aur phir uske neeche ek baar aur ho, to har note sab kuch do baar kehta hai.

## Poora solution

[[code-tabs]]
