## Idea

Ab tak filter field ki tulna aisi value se karta tha jo tumhe pata thi. Yahan har document ki seema alag hai: wo **usi document ka doosra field** hai. Iske liye `$expr` hai. Uske andar dollar sign se shuru hone wale text ka matlab hai "is field ki value".

Aur dukaan badi hai, isliye mile hue documents pehle jama nahi kiye jaate. Wo ek-ek karke aate hain aur usi waqt kaam me aate hain.

## Ek-ek kadam

**1. Ek document ke do fields.** Operator ko ek list milti hai jisme uske dono taraf hain:

```js
{ $expr: { $lte: ["$stock", "$reorderAt"] } }
```

**2. Sirf gine hue items.** `$expr` ke andar jo field hai hi nahi, wo har number se chhota maana jaata hai. Bina `stock` wala item sabse khaali shelf lagega. Isliye `$exists` se dono fields maango.

**3. Order.** `sort({ stock: 1, name: 1 })`. Sort database karta hai, isliye tumhare program ko bas haath wala document rakhna hota hai.

**4. Chalo aur ruko.** `for await` documents ko hisson me mangwata hai aur tumhe ek-ek deta hai. Jo pehla pack zyada mehnga ho, wahan `break`. Isse loop khatam hota hai aur cursor bhi band hota hai, isliye aage kuch nahi mangwaya jaata.

## Aam galtiyan

- **`{ stock: { $lte: "$reorderAt" } }`.** `$expr` ke bahar ye bas "$reorderAt" likha hua text hai. Number kabhi text ke barabar ya usse kam nahi hota, isliye kuch nahi milta, aur koi error bhi nahi aata jo tumhe bataye.
- **Bina gine items ko andar aane dena.** Wo sabse pehle aate hain aur paise kha jaate hain.
- **`break` ki jagah `continue`.** Tab neeche ka koi sasta item khareed liya jaata hai, jo rule nahi kehta.
- **`>` ki jagah `>=`.** Jo pack theek bache hue paison ka hai, wo chhoot jaata hai.

## Poora solution

[[code-tabs]]
