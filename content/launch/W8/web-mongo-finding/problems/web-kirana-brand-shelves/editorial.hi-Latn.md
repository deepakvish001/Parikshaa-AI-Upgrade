## Idea

Ek collection ke documents me ek jaise fields hona zaroori nahi. Isliye "Tata nahi" ke do matlab ho sakte hain: koi aur brand, ya koi brand hi nahi. MongoDB bada wala matlab leta hai. `$ne` aur `$nin` sirf poochte hain "kya ye value yahan hai?", aur jis document me field hi nahi, usme value bhi nahi, isliye wo mil jaata hai.

`exceptBrands` ko yahi chahiye, par `otherPackets` ke liye ye zyada hai.

## Ek-ek kadam

**1. Kai me se ek.** `{ brand: { $in: brands } }` list ko jaisi hai waisi hi leta hai. List khaali ho to koi document uska hissa nahi ho sakta, isliye kuch nahi milta. `if` ki zaroorat nahi.

**2. Kai me se koi nahi.** `{ brand: { $nin: brands } }` baaki sab deta hai, khula saamaan bhi. List khaali ho to poori dukaan.

**3. Doosra brand, par brand ho zaroor.** Ek field ke baare me do sawaal ek hi object me jaate hain:

```js
products.find({ brand: { $ne: brand, $exists: true } });
```

## Aam galtiyan

- **Sirf `$ne` par ruk jaana.** Jab tak test ke har item me brand hai, sab sahi dikhta hai. Phir khuli cheeni packets ki shelf par pahunch jaati hai.
- **Har jagah `$exists: true` lagana.** Ab "baaki sab kuch" me se khula saamaan gayab hai.
- **List ko hi value bana dena**, `{ brand: brands }`. Ye aisa document maangta hai jiska `brand` khud ye list ho, aur aisa koi nahi.
- **Khaali list ko "koi filter nahi" samajhna.** Sawaal tha "in brands ke items", aur brand ek bhi nahi tha. Sahi jawab `[]` hai, poori dukaan nahi.

Jab bhi filter me "nahi" likho, khud se poocho ki jin documents me field hi nahi, unka kya hona chahiye.

## Poora solution

[[code-tabs]]
