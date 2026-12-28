## Idea

Teeno pages ek jaisi dikhne wali field banate hain. React ke liye ye teen alag fields hain, har ek alag page ke andar. Page badalte hi purana page apni har cheez ke saath hat jaata hai, aur naya page ek nayi, khaali field laata hai.

Kisi cheez ko bachana hai to use us hisse se bahar rakho jo badalta hai. Aisi ek jagah tum jaante ho: root layout. Par wahan field site ke har page par dikhegi. Hume aisi jagah chahiye jo sirf in teen pages ke chaaron taraf ho.

`app` ke har folder ka apna `layout.tsx` ho sakta hai. Wo us folder ke page aur uske neeche ke folders ke saare pages ke chaaron taraf rehta hai.

```
app/layout.tsx              the whole site
  app/weavers/layout.tsx    /weavers, /weavers/dyes, /weavers/looms
    page.tsx                the page of the moment
```

Layouts ek ke andar ek rehte hain. `/weavers` se `/weavers/dyes` jaate waqt dono layouts pehle aur baad me wahi hain, isliye dono bane rehte hain aur sirf page badalta hai.

## Kadam dar kadam

**1. Naya layout.** Menu aur field yahan aate hain, aur page `children` ban kar aata hai:

```tsx
export default function WeaversLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav className="corner-nav" aria-label="Weavers' corner">…</nav>
      <QuestionBox />
      {children}
    </>
  );
}
```

Yahan `<html>` aur `<body>` nahi hain: wo sirf root layout me hote hain.

**2. Teeno pages.** Menu aur field hata do. Bachta hai sirf ek `<main>`.

Kaam par settings ya dashboard ka side menu isi tarah banta hai.

## Aam galtiyan

- **Ek page me copy reh gayi.** Us page par do fields dikhti hain, aur unme se ek hi apna text sambhaalti hai.
- **`layout.tsx` ki jagah `template.tsx`.** Wo unhi pages ke chaaron taraf rehta hai, par Next.js use har kadam par naya banata hai. Jab field ko phir khaali hona ho tab ye kaam ka hai, yahan galat hai.
- **Sirf menu hataya.** Field ab bhi pages me hai, isliye ab bhi khaali ho jaati hai.
- **Root layout ki copy.** Uske apne `<html>` aur header se site ka upar wala hissa do baar dikhta hai. Andar wale layout me sirf wahi hota hai jo wo jodta hai.

[[code-tabs]]
