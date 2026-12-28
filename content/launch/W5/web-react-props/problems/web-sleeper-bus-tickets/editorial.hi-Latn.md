## Idea

Props HTML ke attributes jaise dikhte hain, par ek bada fark hai. HTML ka attribute hamesha text hota hai. Prop koi bhi value ho sakta hai, aur kaunsi, ye tum likhne ke tareeke se chunte ho. Quotes text dete hain. Braces wo dete hain jo JavaScript unke andar likha hai.

## Kadam dar kadam

**1. Fare number hai.** `Ticket` nikaalta hai `props.fare + 25`. Number ke saath ye jod hai, aur text ke saath dono bas chipak jaate hain:

```jsx
<Ticket fare="450" />   // "450" + 25 is "45025"
<Ticket fare={450} />   // 450 + 25 is 475
```

**2. Blanket nahi.** `blanket="false"` paanch letters ka text hai. Jo text khaali nahi hai wo true gina jaata hai, isliye nishaan aa jaata hai. `blanket={false}` likho, ya prop chhod do, jaise hum karte hain:

```jsx
<Ticket passenger="Meena" berth="L2" fare={450} />
```

**3. Blanket ke saath.** Akela naam kaafi hai. `blanket` aur `blanket={true}` ek hi baat hai.

**4. Total.** `Total` fees ko `fares` me jodta hai, isliye use bhi numbers chahiye: 1990 aur 4 guna 25 milkar 2090. Braces me jod bhi aa sakta hai, isliye `fares={450 + 620 + 380 + 540}` bhi utna hi sahi hai.

## Aam galtiyan

- **Ek number ab bhi quotes me.** Teen tickets sahi hain, aur Joseph ko ₹54025 dene hain. Koi warning nahi aati, isliye har ticket dekho.
- **`blanket="false"`.** Padhne me "nahi" lagta hai aur matlab "haan" hai. Kavya ke ticket par nishaan wahan hai jahan nahi hona chahiye.
- **Blanket bhool gaye.** Chhoda hua prop `undefined` bankar pahunchta hai, aur wo true nahi gina jaata. Joseph thand me jam jaata.
- **Total quotes me.** `fares="1990"` se ₹1990100 aata hai. `tickets="4"` yahan nuksaan nahi karta, kyunki `*` text ko number bana deta hai. Is par bharosa mat karo: `+` aisa nahi karta.

## Poora solution

[[code-tabs]]
