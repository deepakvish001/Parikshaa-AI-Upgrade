## Idea

Yahan do sawaal hain, aur unhe alag rakhna achha hai. **Is tag ka rang kaunsa hai?** Ye ek hi baar tay hota hai, shabdon par. **Wahi rang aur kaun pehenta hai?** Border, dot aur icon bas shabdon ki nakal karte hain.

## Kadam-kadam

**1. Seller ka rang lo, warna apna.** Custom property inherit hoti hai, isliye shop par likha `--tag` andar ke har tag tak pahunchta hai, aur paas wala use badal deta hai. Jahan kuch nahi pahunchta, wahan `var()` ki doosri value lagti hai:

```css
.tag {
  color: var(--tag, #4b5563);
}
```

"Koi value hai kya?" ye sawaal tag par, aakhri pal me poochha jaata hai. Isiliye ye shop, parcel aur tag teenon ke liye sahi hai, har ek ke alag rule ke bina.

**2. Baaki sab shabdon ke peeche chalein.** `currentColor` ka matlab hai "is element ka text colour":

```css
.tag { border-color: currentColor; }
.dot { background: currentColor; }
.tag svg { stroke: currentColor; }
```

Dot aur icon ka apna koi `color` nahi hai. Wo use tag se inherit karte hain, isliye wahan bhi `currentColor` shabdon ka hi rang hai.

**3. Dekho muft me kya mila.** `page.css` returned parcel ke shabd red karta hai. Use dots aur icons ka kuch pata nahi, phir bhi wo red ho jaate hain, kyunki unhone `--tag` kabhi maanga hi nahi. Unhone shabdon ka rang maanga tha.

## `initial` kyun zaroori hai

Custom property ke liye `--tag: initial` ka matlab hai "yahan koi value nahi", chahe bahar shop par ho. Tab `var()` apne fallback par jaata hai. Parcel apni shop ke rang se bahar aa sakta hai, aur koi extra class nahi chahiye.

## Aam galtiyan

- **Default `:root` par.** `:root { --tag: #4b5563; }` parcel 203 tak bilkul waisa hi dikhta hai. Wahan variable ki value nahi hai, `var(--tag)` ka fallback nahi hai, aur shabd label ki syaahi le lete hain.
- **Default `.tag` par.** Khud element par likhi value har inherited value ko hara deti hai. Shop ka rang andar aa hi nahi paata.
- **Variable chaar jagah.** Tab chaaron tabhi tak ek jaise hain jab tak rang `--tag` se aata hai. Returned parcel me red shabd green border me aa jaate hain.
- **Fallback nahi.** Declaration chhodi nahi jaati: `color` inherited rang ban jaata hai. Gehre neele label par ye halke kaagaz par halke shabd hain.

## Poora solution

[[code-tabs]]
