## Idea

Text ko dots par kaatna aasan hai. Mushkil hissa ek level upar hai: text ke bahar wala box apne content se patla hone ko taiyaar nahi. Flex item ka ek chhupa rule hai, `min-width: auto`, yaani "mere sabse lambe na tootne wale tukde se chhota kabhi nahi". Ek line me likha lamba number aisa hi tukda hai, isliye item chauda rehta hai aur button ko bahar dhakelta hai.

## Kadam-kadam

**1. Row, jiska beech wala hissa badhta hai.**

```css
.parcel { display: flex; align-items: center; gap: 12px; }
.parcel-text { flex: 1; }
```

**2. Text ke liye dots.** Ye teen lines saath me hi kaam karti hain: ek line me raho, jo bahar nikle use chhupao, aur kaatne ki jagah nishaan lagao:

```css
.who, .track {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

Dots abhi bhi nahi! Text ka parent uske saath hi chauda ho gaya hai, isliye kuch bahar nikalta nahi aur kaatne ko kuch hai nahi.

**3. Beech wale ko chhota hone do.**

```css
.parcel-text { min-width: 0; }
```

Ab item theek utni jagah leta hai jitni bachi hai, aur andar ka text wahin kat jaata hai. Icon aur button ko apna koi rule nahi chahiye: `flex: 1` beech wale ko 0 se shuru karta hai, isliye row kabhi zyada bhari nahi hoti aur kisi ko sikudna nahi padta.

## Aam galtiyan

- **`.track` par `min-width: 0`.** Mana karne wala flex item hai, yaani row ka seedha child. Rule wahin likho.
- **Page par `overflow: hidden`.** Sideways scroll gaya, par saath me button bhi gaya.
- **Pixels me `max-width`.** Ek phone par baithta hai. Usse chhota phone phir bhi scroll karta hai, aur laptop aise text ko kaat deta hai jiske paas bahut jagah hai.
- **Text ke liye `flex: 1 1 auto`.** Row shuru se hi zyada bhari hoti hai, aur icon bhi dab jaata hai.

## Poora solution

[[code-tabs]]
