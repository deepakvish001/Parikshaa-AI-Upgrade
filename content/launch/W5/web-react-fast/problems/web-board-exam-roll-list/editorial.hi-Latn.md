## Lambi sheet par ek khidki

10,000 rows koi nahi dekhta. Box das ya gyarah dikhata hai. Isliye lambi sheet rakho, par us par sirf wo rows lagao jo box ke peeche khadi hain.

Sheet ko poori oonchai chahiye, warna scroll bar jhooth bolega:

```tsx
<div id="sheet" style={{ position: "relative", height: shown.length * ROW }}>
```

## Kaun si rows?

Saari rows 40 px oonchi hain, isliye ek bhaag kaafi hai. `scrollTop` batata hai ki box ke upar kitne pixel hain:

```tsx
setAbove(Math.floor(event.currentTarget.scrollTop / ROW));
```

Hum rows ki ginti rakhte hain, pixels nahi. Jab tak ungli usi row ke andar chalti hai, number wahi rehta hai aur React kuch draw nahi karta.

Wahan se box ko **gyarah** rows chahiye, das nahi: wo ek row ke beech se shuru ho to doosri ke beech me khatam hota hai. Dono taraf chaar extra rows tez ungli ke liye hain. `Math.max(0, …)` zaroori hai, kyunki `slice(-4, 15)` end se ginta aur top par kuch nahi deta.

## Har row apni jagah par

Page ki pehli row list ki row 4312 ho sakti hai. Uski jagah list se aati hai, slice se nahi:

```tsx
style={{ position: "absolute", top: (from + i) * ROW, width: "100%" }}
aria-posinset={from + i + 1}
```

Screen reader ko page me lagbhag 19 rows hi milti hain. `aria-posinset` aur `aria-setsize` use batate hain "4321 of 10000".

## Doosri list, phir se top par

Hamara number aur box ki apni scroll ki jagah do alag cheezein hain. Division chunne par dono 0 hote hain. Sirf number badlo to box sheet me bahut neeche hi rehta hai aur khaali hissa dekhta hai. Jis component me box hai us par `key={division}` bhi chalta hai: dono naye sire se shuru hote hain.

## Aam galtiyan

- Theek `400 / 40` rows: aadhi row par box ke neeche khaali jagah bachti hai.
- Oonchai `results.length` se: chhoti list ke baad lambi khaali sheet aati hai.
- `aria-posinset={i + 1}`: har screen phir 1 se shuru hoti hai.

## Ye kab na karein

Browser ki apni search (Ctrl+F) sirf wahi rows dhoondhti hai jo page me hain, aur print bhi unhi ko karta hai. 200 rows ho to sabko page me rakho.

## Poora solution

[[code-tabs]]
