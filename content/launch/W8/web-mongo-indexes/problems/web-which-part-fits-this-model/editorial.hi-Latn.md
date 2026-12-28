## Idea

Index ek sorted list hai. Wo tab madad karta hai jab tumhe pata ho ki cheez **kahan se shuru hoti hai**, jaise phone book me: "Sha" wale saare naam saath me hain, par "beech me *arm* wale naam" ka koi page nahi hota.

**Model** ke liye koi trick nahi chahiye. `fits` me ek list hai, aur us par bane index me **har element ki ek entry** hoti hai. Jo part teen phones me lagta hai wo teen jagah khada hai. Ise multikey index kehte hain; likhte ise baaki indexes jaise hi hain, aur `{ fits: "Redmi Note 13" }` poora element dhoondhta hai.

**Word** lambe naam me kahin bhi hota hai. `name` ke index par `/disp/i` saari 900 keys padhta hai, kyunki "display" kisi bhi word ke baad aa sakta hai. Isliye har word ko apni jagah do: ek doosri list, `words`, small letters me, aur us par index.

## Ek-ek kadam

**1. Naam ko kaato.** `"Back cover (blue)"` ban jaata hai `["back", "cover", "(blue)"]`. Ye part jodte waqt karo **aur** naam badalte waqt bhi.

**2. Purane parts ko saath lao.** Pipeline wala update har document ka apna naam padhta hai:

```js
parts.updateMany({ words: { $exists: false } }, [{ $set: { words: { $split: [{ $toLower: "$name" }, " "] } } }]);
```

Filter ki wajah se doosre start par kuch likhna nahi padta.

**3. Shuruaat se poocho.** `/^disp/` index ke liye ek range hai, `disp` se `disq` tak. Teeno chahiye: `^`, bina `i` flag ke, aur dono taraf small letters.

**4. Jo type hua use escape karo.** Pattern me `6.5` ko `645` bhi mil jaata hai, aur `(bl` to pattern hai hi nahi.

## Bina pattern ke

Range bhi yahi karta hai, par ek jaal ke saath. List par `{ $gte: "disp", $lt: "disq" }` ko **do alag** words mil kar poora kar sakte hain. `$elemMatch` dono baatein ek hi word se poochta hai:

```js
{ words: { $elemMatch: { $gte: from, $lt: from + "\uffff" } } }
```

## Ye kab sahi hai?

Naam, tags aur codes ke liye. Lambe texts, spelling ki galtiyan aur "sabse achha match pehle" asli text search ka kaam hai. Aur har element ek aur entry hai jo likhni padti hai: paanch words, paanch entries. Do lists ek compound index me nahi aa sakti; jis document me dono fields me list ho, use MongoDB mana kar deta hai.

## Aam galtiyan

- **`name` par index** aur bina `^` ka pattern: plan IXSCAN kehta hai, phir bhi har key padhi jaati hai. Keys dekho, stage ka naam nahi.
- **`/^disp/i`**: `i` ke saath index ko pata nahi chalta ki kahan se shuru kare.
- **Aisi copy jise koi update nahi karta.**

## Poora solution

[[code-tabs]]
