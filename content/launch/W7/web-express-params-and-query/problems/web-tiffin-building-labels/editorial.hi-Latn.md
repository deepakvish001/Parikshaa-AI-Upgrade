## Idea

Address me kuch nishaanon ka apna kaam hota hai: `/` tukde alag karta hai, `?` se query shuru hoti hai, `%` se ek coded nishaan. Jis naam me inme se kuch ho, use address me daalne se pehle encode karna padta hai, warna wo nishaan wahan apna kaam kar deta hai. `encodeURIComponent("Wing A/2")` ka jawab `Wing%20A%2F2` hai: ek hi tukda, jisme koi `/` nahi bacha.

Andar aate waqt Express pehle address ko har `/` par kaatta hai, phir har tukde ko decode karta hai. Isliye `req.params.building` pehle se "Wing A/2" hai, jaisa log likhte hain.

## Ek-ek kadam

**1. Har naam ko alag se encode karo**, aur tukde uske baad jodo:

```js
`/areas/${encodeURIComponent(area.name)}/buildings/${encodeURIComponent(b.name)}`
```

**2. Params jaise hain waise hi lo.** Pehle area dhoondho, aur na mile to `404` do.

**3. Building sirf usi area ki buildings me dhoondho.** "Wing A/2" Shivaji Nagar me bhi hai aur Camp me bhi, aur dono ka apna gate hai.

## Aam galtiyan

- **Poore address par `encodeURI`.** Wo bane-banaye address ke liye hai, isliye `/` aur `?` ko chhod deta hai. "50% Tower" khulta hai, "Wing A/2" nahi.
- **Sirf building ko encode karna.** Area bhi ek naam hai: "Sector 27/A, Nigdi".
- **Ek baar aur decode karna.** `decodeURIComponent("50% Tower")` error throw karta hai, kyunki `% T` koi coded nishaan nahi hai, aur poochhne wale ko `500` milta hai.
- **Building ko sab areas me dhoondhna.** Tab Camp ka crate Shivaji Nagar ke back gate par pahunch jaata hai.

## Poora solution

[[code-tabs]]
