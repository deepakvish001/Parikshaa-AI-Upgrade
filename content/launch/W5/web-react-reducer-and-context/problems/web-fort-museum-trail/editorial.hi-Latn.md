## Idea

Room kisi bhi gehraai par ho sakta hai, aur `plan.tsx` neeche kuch nahi deta. Isliye har room apne andar ki har cheez ko kuch deta hai: ab tak ka trail aur band hone ka time. Room wo padhta hai jo around ka sabse paas wala room deta hai, usme khud ko jodta hai, aur result apne children ko deta hai.

## Step by step

**1. Har room ke bahar kya hai?** Kuch nahi: na trail, na time. Yahi context ka default hai, isliye sabse bahar wale room ke liye alag case nahi chahiye.

```tsx
const AroundContext = createContext<Around>({ trail: [] });
```

**2. Padho, phir jodo.** `around` wo hai jo bahar wala room deta hai, `here` wo hai jo ye room deta hai.

```tsx
const here: Around = {
  trail: [...around.trail, name],
  closes: closes ?? around.closes,
};
```

Har baar naya array. Bahar wale room ka array waisa hi rehta hai, isliye bagal wala agla room sahi trail se shuru karta hai.

**3. Sirf children ko do.**

```tsx
<AroundContext value={here}>{children}</AroundContext>
```

`useContext` component ke **upar** dekhta hai. Room jo value khud deta hai, use wo kabhi nahi padhta. Tag band hote hi bahar wali value phir chalti hai, isiliye Map gallery wapas 6:00 pm par hai.

**4. Gehraai trail me pehle se hai.** Sabse bahar wale room ke around trail me 0 naam hain, to uski heading `h2` se `h6` wali list ki pehli hai. `Math.min` aakhri par rok deta hai. Jis component ka naam variable me ho, use capital letter chahiye: `<Heading>`.

## Aam galtiyan

- **Apna time dikhana par purana aage dena.** Coin hall 4:30 pm kehta hai, aur uske andar Copper coins 6:00 pm.
- **Component ke bahar ek hi list.** Draw karte waqt usme `push` karo, to har room ko padosiyon ke naam bhi milte hain. Baad me cellar khulta hai to list purane naamon se bhari hoti hai.
- **Context me sirf parent ka naam.** Do levels tak sahi, teesre par galat.
- **`h6` par na rukna.** Browser `h7` ko saada text dikhata hai, aur screen reader ko wahan heading nahi milti.
- **`children` me ghoomkar props jodna.** Jaise hi do rooms ke beech kuch aur ho, jaise Upstairs wala box, ye toot jaata hai.

## Poora solution

[[code-tabs]]
