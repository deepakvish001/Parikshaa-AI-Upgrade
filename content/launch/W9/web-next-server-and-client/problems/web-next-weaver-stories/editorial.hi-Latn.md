## Idea

Client component kisi server component ko **import** nahi kar sakta. Jo wo import karta hai wo uske saath browser me jaata hai, aur ye kahani wahan nahi jaa sakti. Par client component use **dikha** zaroor sakta hai. Bas wo use bahar se, bani banayi milni chahiye.

Tareeka tum React se jaante ho: `children`. Fold kehta hai "yahan kisi cheez ki jagah hai", aur use pata nahi ki wahan kya aayega. Page server component hai. Wo dono ko use kar sakta hai, isliye kahani ko fold me page rakhta hai.

| Kaun | Kahan chalta hai | Kya jaanta hai |
|---|---|---|
| page | server | fold aur kahani |
| kahani | server | data |
| fold | server aur browser | khula ya band, aur `children` ki jagah |

Browser ko bane banaye paragraphs milte hain. `WeaverStory` ya `lib/stories.ts` ka code use kabhi nahi milta.

## Kadam dar kadam

**1. Jagah.** `Fold` `children: ReactNode` leta hai.

**2. State.** Har fold me apna ek `open`, isliye har ek apne aap chalta hai. `aria-expanded={open}` usi se banta hai.

**3. Band, par maujood.** Kahani ko chhupao, par page me rakho:

```tsx
<div hidden={!open}>{children}</div>
```

**4. Page** dono ko jodta hai:

```tsx
<Fold name={weaver.name}>
  <WeaverStory id={weaver.id} />
</Fold>
```

Kaam par ye shakl har waqt dikhti hai: dialog, tabs, menu ya poori site ke chaaron taraf ka theme client components hote hain, aur unke andar ki cheez server par rehti hai.

## Aam galtiyan

- **Fold me `import { WeaverStory }`.** Ye import kahani aur uske data ko browser wale hisse me kheench leta hai. Site build nahi hoti.
- **`{open && children}`.** Screen par sahi lagta hai. Par jab tak fold band hai, kahani server ke HTML me banti hi nahi.
- **Sab folds ke liye ek hi state.** Doosri kahani kholo to pehli band ho jaati hai. Wo alag cheez hai, aur yahan kisi ne maangi nahi.
- **`aria-expanded="false"` ek baar likh diya.** Kahani khul jaati hai, par screen reader "collapsed" hi bolta rehta hai. Value ko state ke saath chalna chahiye.

[[code-tabs]]
