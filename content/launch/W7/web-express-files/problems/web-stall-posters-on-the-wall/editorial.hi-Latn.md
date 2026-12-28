## Idea

`express.static(folder)` ek folder ko addresses me badal deta hai: usme jo pada hai, koi bhi le sakta hai. Isliye suraksha middleware me nahi, is baat me hai ki **aap kaunsa folder batate ho**. Visitors ke liye bane folder me wahi hota hai jo visitors le sakte hain; program, data aur settings uske bagal me rehte hain, andar kabhi nahi.

Starter `"."` batata hai, yaani poora project. Posters chalte hain, aur `/sellers.json` bhi.

## Ek-ek kadam

**1. Ek folder, ek address.** `app.use` ka pehla argument batata hai ki folder kahan dikhega:

```js
app.use("/wall", express.static("public"));
```

`/wall/wall.css` ki request se `/wall` hat jaata hai aur wo `public/wall.css` ban jaati hai. Type file ki ending se aata hai, `/wall/` par `index.html` milta hai, aur `..` wala address ya dot se shuru hone wali file nahi di jaati.

**2. Jo na mile, use aage bhejta hai.** `express.static` 404 ka jawab nahi deta. Wo agla function bulata hai, taaki aapke routes ko bhi mauka mile. `POST` ke saath bhi yahi hota hai.

**3. Aakhri function jawab deta hai.** Usse pehle kisi ne jawab nahi diya to ab koi nahi dega. Sabse aakhir me bina address ka seedha `app.use` har address aur har method ko pakadta hai:

```js
app.use((req, res) => {
  res.status(404).json({ error: "Nothing here" });
});
```

Iske bina Express apna HTML page bhejta hai, aur JSON padhne wala client us par atak jaata hai.

## Aam galtiyan

- **Purani line wahin chhod dena.** Naya folder chal raha hai, to `/sellers.json` koi dobara nahi dekhta. Jo addresses fail hone chahiye, unhe bhi try karo.
- **Aakhri function ke liye `app.get`.** Galat address par `POST` ko tab bhi HTML page milta hai.
- **Har file ka alag route.** Tab tak chalta hai jab tak koi naya poster na jode.
- **404 wala function pehle rakhna.** Kram hi sab kuch hai: wo har request ka jawab de dega.

Kaam par aisa folder aksar CDN ya nginx deta hai. Niyam wahi rehta hai: public wahi folder ho jo public hone ke liye bana hai.

## Poora solution

[[code-tabs]]
