## Idea

`Parcel` ek type me teen shapes hai. Har shape me wahi field hai, `kind`, aur usme ek aisa shabd jo kisi aur shape me nahi. Pehle wo shabd poochho, phir TypeScript jaanta hai ki tumhare haath me kaunsi shape hai. Us branch ke andar wo usi shape ke fields padhne deta hai, aur kuch nahi.

## Kadam dar kadam

**1. Error padho.** `Property 'shelf' does not exist on type 'Collected'` shor nahi hai. Wo kehta hai ki kuch parcels ke liye ye line `shelf undefined` chhapegi. Compiler ne bug page se pehle pakad liya.

**2. `kind` par branch karo.**

```ts
switch (parcel.kind) {
  case "waiting":
    // here parcel is a Waiting: it has a shelf
    return `${parcel.name}: shelf ${parcel.shelf}`;
```

`collected` wali branch me `parcel.shelf` phir se error hai, aur `parcel.by` chalta hai.

**3. Jo field gayab ho sakta hai, uska dhyan rakho.** `by?: string` ka matlab hai text ya `undefined`. Template khushi se `undefined` shabd chhaap dega, aur koi type error nahi batayega. `??` sirf usi case me doosri value deta hai:

```ts
return `${parcel.name}: taken by ${parcel.by ?? "the owner"}`;
```

**4. `default` mat likho.** Teeno kinds return karte hain, isliye function hamesha text deta hai. Kal hostel chautha kind jode to TypeScript isi function par ungli rakhega: ab wo bina `return` ke khatam ho sakta hai.

## Aam galtiyan

- **`if (parcel.shelf)`.** Ye shelf `0` par bhi false hai. Ye poochho ki kind kya hai, ye nahi ki value khaali dikhti hai ya nahi.
- **`as` ke saath har field optional.** Error gaya, aur madad bhi gayi: us branch me galat field ka naam bhi chal jaayega.
- **Aakhri kind ke liye `default`.** Aaj chalta hai, aur kal chauthe kind ko chhupa deta hai.

## Poora solution

[[code-tabs]]
