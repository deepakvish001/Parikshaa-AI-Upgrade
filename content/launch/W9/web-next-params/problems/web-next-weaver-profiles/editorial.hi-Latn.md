## Idea

Page do waqt ban sakta hai: jab site build hoti hai, ya jab koi use maangta hai. `[slug]` jaise folder me build ko pata nahi hota ki kaunse naam hain, isliye wo kuch nahi banati, aur har visitor par page phir se banta hai. Tum build ko naam bata sakte ho.

| Address | Kab banta hai | Visitors ke kaaran reads |
|---|---|---|
| guide me hai | build ke waqt | koi nahi |
| baad me juda | pehli visit par, phir rakha jaata hai | ek |
| kisi ka naam nahi | pehli visit par | ek, aur jawab 404 |

## Kadam dar kadam

**1. Jo pages pehle se banane hain, unke naam do.** Ye function page ki apni file se export karo. Har object me ek page ke params hain, aur key wahi shabd hai jo brackets me hai:

```tsx
export async function generateStaticParams() {
  const guide = await getPrintedGuide();
  return guide.map(({ slug }) => ({ slug }));
}
```

List ka poora hona zaroori nahi. Jo address usme nahi hai, wo tab banta hai jab pehla visitor maangta hai.

**2. Jo naam kisi ka nahi, use "not found" kaho.**

```tsx
if (!weaver) notFound();
```

`next/navigation` ka `notFound()` throw karta hai, isliye uske baad kuch nahi chalta, aur TypeScript jaanta hai ki `weaver` maujood hai. Server status 404 deta hai.

**3. Uska apna message do.** Next.js page se upar jaate hue sabse paas wali `not-found.tsx` dikhata hai. `app/weavers` ki file `app` wali se zyada paas hai, isliye wo sirf weavers ke liye bolti hai. Wo `app/weavers/[slug]` me bhi ho sakti hai.

Kaam par log sabse zyada dekhe jaane wale pages pehle se banate hain, das lakh me se sau products, aur baaki pehle visitor par chhod dete hain. Data badle to rakhe hue pages phir se banane padte hain: wo aage ka chapter hai.

## Aam galtiyan

- **Guide tay karti hai ki kaun hai.** Guide me jo naam nahi, uspar `notFound()` chalane se ek read bachta hai, par baad me jude weavers gayab ho jaate hain. `export const dynamicParams = false` bhi yahi karta hai, aur message bhi general wala dikhata hai.
- **Page se maafi ka text return kiya.** Log sahi shabd padhte hain, par status 200 hai, aur search engines address rakh lete hain.
- **Sirf `notFound()`, paas me koi file nahi.** Status sahi hai, par general message aata hai.
- **`generateStaticParams` nahi hai.** Saare pages sahi dikhte hain. Sirf log batata hai ki har visit par register phir padha jaata hai.

[[code-tabs]]
