## Idea

Student teen cheezein chunta hai, isliye state me teen cheezein hain. Centres aur shifts ki lists uski choice nahi hain. Wo shehar aur centre se nikalti hain, aur component jab bhi chalta hai tab nikaali jaati hain. Bas ek sawaal bachta hai: ek choice badle to aage ki kaunsi choices ab bhi ho sakti hain? Iska jawab handler deta hai, usi waqt jab badlav hota hai.

## Kadam dar kadam

**1. Teeno choices ka ek object.** Khaali text ka matlab hai "abhi nahi chuna".

```jsx
const [choice, setChoice] = useState({ city: "", centreId: "", shift: "" });
```

Centre ko uski id se rakha hai. Naam se kaam nahi chalega, kyunki do shehron me `Model Inter College` hai.

**2. Lists nikaalo.**

```jsx
const inCity = centres.filter((one) => one.city === city);
const centre = centres.find((one) => one.id === choice.centreId);
const shifts = centre ? centre.shifts : [];
```

**3. Naya shehar wo sab khaali karta hai jo us par tika hai.** Ye ek hi call hai, isliye aisa koi pal nahi jab Lucknow ke neeche Kanpur ka centre ho.

```jsx
setChoice({ city: event.target.value, centreId: "", shift: "" });
```

**4. Naya centre shift ko dekhta hai.**

```jsx
const keep = next !== undefined && next.shifts.includes(shift);
setChoice({ city, centreId: event.target.value, shift: keep ? shift : "" });
```

Student wapas `Choose a centre` par jaaye to `next` nahi milta. Tab shift bhi chali jaati hai.

**5. Disabled bhi ek constant hai:** `disabled={!city}` aur `disabled={!centre}`.

## Aam galtiyan

- **Sirf centre khaali karna.** Purani shift state me baithi rehti hai. Shift disabled hai, isliye kisi ko dikhti nahi. Phir student naye shehar me centre chunta hai, aur wahan aisi shift khadi hai jo kisi ne chuni hi nahi.
- **Shift ko kabhi na jaanchna.** List `Choose a shift` dikhati hai, kyunki uski value options me nahi hai. Neeche ki line ab bhi Evening kehti hai. Page ke do hisse alag baat bolte hain.
- **Baad me shift khaali karne wala effect.** Page pehle galat jodi ke saath banta hai, phir uske bina dobara. Handler ko sab pata hai, wo turant kar sakta hai.
- **Centre ko naam se dhoondhna.** Kanpur me tumhe Lucknow ki shifts milti hain.

## Poora solution

[[code-tabs]]
