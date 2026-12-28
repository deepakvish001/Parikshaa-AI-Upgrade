## Idea

Address wahi rehta hai, version header batata hai. Andar ka program sirf **sabse naya** form jaanta hai. Purani app ke liye taiyaar jawab ko peeche le jaate hain, har version par ek chhota kadam, jab tak wo us waqt jaisa na dikhe.

## Ek-ek kadam

**1. Har badlaav ka ek kadam.** Har version jaanta hai ki usse pehle wala kaise banta hai:

```js
back: ({ trips, ...rest }) => ({ ...rest, times: trips.map((trip) => trip.leaves) }),
```

`2025-04-01` ke liye do kadam ek ke baad ek chalte hain, `2025-10-01` ke liye ek, sabse naye ke liye koi nahi. Agle version ke liye bas ek naya kadam likhna hoga. Purane kadam kisi ko chhoone nahi padenge.

**2. Naya banao, purana mat badlo.** `getTimetable` wahi object deta hai jo memory me hai, sabke liye ek hi. Jo kadam usi me likhta hai wo agle caller ka jawab badal deta hai. `map` aur `{ ...rest }` naye banate hain.

**3. Header nahi, to sabse purana.** Pehli apps tab bani thi jab version the hi nahi. Wo ab header bhej nahi sakti, aur unhe pehla form chahiye. Header na hone ka matlab sabse naya hota, to har naya version unhe tod deta.

**4. Sirf wo dates jo hain.** `2025-12-01` theek lagti hai, par us par kisi ne app kabhi test nahi ki. List wala error developer ki usi din madad kar deta hai.

**5. `Vary`.** Raaste ka cache jawab ko address se yaad rakhta hai, aur yahan ek address ke teen jawab hain. `Vary: Api-Version` use kehta hai ki ye header bhi dekho. Ise sabse pehle lagate hain, kisi bhi jawab se pehle, isliye errors me bhi hota hai.

Kaam par Stripe aur GitHub apni API ke version aise hi header me date se dete hain.

## Aam galtiyan

- **Timetable ko usi jagah badal dena.** Pehli request sahi hai. Uske baad sabse nayi apps ko purane naam milte hain, restart hone tak.
- **`date <= asked`.** Caller ko koi na koi version mil jaata hai, bina bataye ki ye wo nahi jo maanga tha.
- **`Vary` sirf sahi jawab ke saath.** Cache ek app ke liye bana `404` rakh kar doosri app ko de sakta hai, galat `Api-Version` ke saath.

## Poora solution

[[code-tabs]]
