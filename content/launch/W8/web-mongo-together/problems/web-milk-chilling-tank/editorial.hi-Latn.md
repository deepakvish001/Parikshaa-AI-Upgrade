## Idea

Code tank padhta hai, sochta hai, aur ek number wapas likh deta hai. Padhne aur likhne ke beech doosra counter bhi yahi kar sakta hai. MongoDB ka ek vaada yahan kaam aata hai: **ek document ka badlaav poora hota hai ya bilkul nahi, aur usi document ke do badlaav kabhi ek saath nahi chalte.** Isliye "jagah hai kya?" wala sawaal badlaav ke andar hi hona chahiye.

## Gadbad kahan hoti hai

Tank me 320 litres hain. Do counter hain, har ek 10 litres daalta hai:

1. A ne 320 padha. B ne bhi 320 padha.
2. A ne 330 likha. B ne bhi 330 likha.

Daale gaye bees litres, khaate me aaye das. Jagah wali jaanch bhi aise hi tootti hai: dono ko jagah dikhti hai, aur dono milkar zyada ho jaate hain.

## Ek-ek kadam

**1. Jodo, wapas mat likho.** `{ $inc: { litres } }` kehta hai "abhi jitna hai us se 10 zyada". Ab koi pour khota nahi.

**2. Jaanch ko filter me daalo.** Update document ko tabhi badalta hai jab theek usi pal filter baithta ho:

```js
{ _id: id, $expr: { $lte: [{ $add: ["$litres", litres] }, "$capacity"] } }
```

Seedha filter kisi field ko aapki bheji value se milata hai. `$expr` se aap hisaab kar sakte ho aur ek hi document ki do fields ko aapas me mila sakte ho. `$lte`, `$lt` nahi: poora bharna allowed hai.

**3. Tank usi call se lo.** `findOneAndUpdate` ke saath `returnDocument: "after"` is badlaav ke baad ka document deta hai. Is option ke bina purana milta hai.

**4. Kuch wapas nahi aaya?** Matlab kuch badla nahi. Ab ek baar aur padhne se pata chalta hai ki kaunsa jawab sahi hai: `404` ya `409`.

## Ek aur sahi tareeka

`capacity` kabhi nahi badalti, isliye use pehle padh kar filter me `{ _id: id, litres: { $lte: tank.capacity - litres } }` bhej sakte ho. Pehle padhna sirf filter taiyaar karta hai; faisla phir bhi update ke andar hota hai.

## Aam galtiyan

- **Pehle dekho, phir `$inc`.** Koi pour khota nahi, par tank chhalak jaata hai: jo dekha tha wo purana ho chuka.
- **Pehle daalo, zyada ho to wapas nikaalo.** Thodi der khaate me tank zyada bhara rehta hai, aur jo chhota pour aa sakta tha wo mana ho jaata hai.
- **Kuch na mile to hamesha `409`**, tab bhi jab aisa tank hai hi nahi.

## Poora solution

[[code-tabs]]
