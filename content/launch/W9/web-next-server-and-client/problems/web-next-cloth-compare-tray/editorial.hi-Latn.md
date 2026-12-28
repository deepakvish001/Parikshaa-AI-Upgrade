## Idea

Design teen sawaalon se tay hota hai:

- **State kahan rahe?** Ek page ke buttons aur har page ke neeche ki tray use saath me use karte hain, aur `/metres` jaane par bhi use bachna hai. Is raaste me sirf root layout bana rehta hai, isliye state wahin ki hai.
- **Client kya hona chahiye?** Sirf wo jo dabaya jaata hai: provider, tray aur button. Layout, pages aur cards server par rehte hain.
- **Line ke paar kya jaata hai?** Client component ko jo bhi do, wo HTML me likha jaata hai, dikhe ya na dikhe.

## Kadam dar kadam

**1. Server ke children ke chaaron taraf provider.** `CompareProvider` ek client component hai jo `children` leta hai:

```tsx
<CompareProvider>
  {children}
  <CompareTray />
</CompareProvider>
```

Isse pages client components nahi ban jaate. Server unhe banata hai aur taiyaar karke deta hai. Unka code nahi bheja jaata, isliye browser ko kam script load karni padti hai.

**2. Teen fields do**: `id`, `name` aur taiyaar `price`. Kapde ka aur kuch nahi jaata.

**3. Button jaane se pehle focus hatao.** Focus wala button gayab ho to focus kho jaata hai, aur keyboard ya screen reader wale ko apni jagah phir se dhoondhni padti hai. Press ke waqt padosi abhi page par hai:

```tsx
const neighbour = chosen[at + 1] ?? chosen[at - 1];
const target = neighbour ? buttons.current.get(neighbour.id) : heading.current;
target?.focus();
toggle(cloth);
```

Heading code se focus tabhi leti hai jab uspar `tabIndex={-1}` ho.

**4. File par taala lagao.** Browser ka code `getCloths` import kare to poori list ek script me pahunch jaati hai, phones bhi. `import "server-only"` ke saath build hi ruk jaati hai.

## Aam galtiyan

- **Provider aur tray `app/page.tsx` me.** `/metres` jaate hi page chala jaata hai, aur state bhi uske saath.
- **Button ko poora `cloth` dena.** Kuch galat nahi dikhta, par aathon phone page ke source me hain.
- **Poore card ko client component banana**, kyunki usme ek button hai. Chalta hai, par card ka text ab HTML me bhi jaata hai aur code me bhi. `"use client"` sirf button ko chahiye.
- **Focus sirf agle button ko milta hai.** Tab line ka aakhri kapda hatane par focus kahin nahi rehta.

[[code-tabs]]
