## Idea

Part aur bill ki line ek hi cheez lagti hain, par hain nahi. `parts` batata hai ki coupler **abhi** kitne ka hai. Bill batata hai ki **us din** kitne ka tha. Pehla har hafte badal sakta hai, doosra kabhi nahi. Isliye bill naam aur daam ki **copy** rakhta hai.

"Kuch bhi do baar mat rakho" tab achhi salah hai jab ek hi baat do jagah ho. Yahan do alag baatein hain, jo bas pehle din barabar thi.

## Ek-ek kadam

**1. Saare parts ek saath maango.** Har line ka alag sawaal, matlab das lines ke das chakkar. `$in` ids ki poori list leta hai:

```js
parts.find({ _id: { $in: items.map((item) => item.part) } })
```

**2. Order par bharosa mat karo.** Parts database ke order me aate hain, har ek bas ek baar, chahe wo do lines par ho. `_id` se bana `Map` dono baatein sambhal leta hai.

**3. Likhne se pehle mana karo.** Pehle dekho ki koi part gayab to nahi. Phir baad me saaf karne ko kuch nahi hota.

**4. Ek-ek field copy karo.** `{ part, name, price, qty }` wahi leta hai jo tumne chuna. `{ name, price, ...item }` customer ko daam chunne deta hai.

**5. Bill ko waise hi padho.** Sab kuch andar hai, isliye ek `findOne` kaafi hai.

## Copy ya sirf id?

| Kya | Kaise |
|---|---|
| bill ya order par daam, naam, pata | copy: ye ek din ka record hai |
| shop ke page par daam | `parts` se padho: aaj ka hona chahiye |
| part ki photo aur lambi jaankari | id rakho, aur maangne par lao |

Bill part ki id bhi rakhta hai. Usse ab bhi pooch sakte ho ki is mahine kitne coupler bike, chahe ab unka naam kuch bhi ho.

Total save karna chahiye? Yahan dono tareeke sahi hain, kyunki lines kabhi nahi badalti. Save ho to sort karna aur jodna aasaan hai. Jahan lines badalti hain, wahan total usi command me badalna padta hai.

## Aam galtiyan

- **Daam copy kiya, naam nahi.** Bill bilkul waisa hona chahiye jaisa customer ke haath ka kagaz, poora.
- **Daam request se lena.** Koi bhi `"price": 1` bhej sakta hai.
- Gayab part dhoondhne ke liye **`found.length !== items.length`**: ek part do lines par ho to ye sahi bill ko mana kar deta hai.

## Poora solution

[[code-tabs]]
