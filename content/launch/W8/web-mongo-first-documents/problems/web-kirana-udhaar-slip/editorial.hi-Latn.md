## Idea

Slip number screen par text jaisa dikhta hai, par database me wo `ObjectId` hai: 12 bytes, jo 24 characters me dikhaye jaate hain. Filter type aur value dono milata hai. Isliye `{ _id: "665f…" }` kuch nahi dhoondh paata, chahe wahi number tumhare saamne dikh raha ho, aur koi error bhi nahi aata.

To pehle text ko `ObjectId` banana hoga. Aur kyunki log ise type karte hain, usse bhi pehle poocho ki ye ban sakta hai ya nahi.

## Ek-ek kadam

**1. Banane se pehle poocho.** Galat text par `new ObjectId(number)` throw karega. `isValid` chupchaap haan ya na bolta hai:

```js
if (!ObjectId.isValid(number)) {
  console.log("This is not a slip number");
  process.exitCode = 2;
}
```

`new ObjectId(number)` ke aas-paas `try` aur `catch` bhi utna hi sahi hai. Bas dhoondhne wali line ko us `try` se bahar rakho, warna toota hua connection bhi galat number kehlayega.

**2. Slip dhoondho.** `findOne({ _id: new ObjectId(number) })` slip deta hai ya `null`. Capital letters ke liye kuch nahi karna: dono tarah likhne se wahi 12 bytes bante hain.

**3. Paise se rupaye.** 100 se divide sirf print karte waqt karo, aur `toFixed(2)` aakhri zero ko bachata hai.

## Aam galtiyan

- **Text se compare karna.** Har sahi number ka jawab "No slip has this number" aata hai.
- **Bilkul na poochna.** `abc` par customer ko package ke andar ka lamba error dikhta hai.
- **Sirf 24 ki length poochna.** Jis text me `x` ho uski length sahi hai, phir bhi wo throw karta hai.
- **Dono galtiyon ka ek hi message.** "Dobara type karo" aur "ye slip hai hi nahi" ke baad alag-alag kaam karna hota hai.

## Poora solution

[[code-tabs]]
