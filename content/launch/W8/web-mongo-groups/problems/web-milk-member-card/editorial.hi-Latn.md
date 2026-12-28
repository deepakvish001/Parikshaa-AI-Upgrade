## Idea

`$group` documents ko usi order me leta hai jisme wo aate hain. Jod ko isse fark nahi padta. Par "aakhri wala" aur "pehle se baad tak ki list" ko padta hai. Isliye group se **pehle** pours ko samay ke order me lagao.

## Ek-ek kadam

**1. Pehle sort.** `{ $sort: { at: 1 } }`: sabse pehla pour pehle, sabse baad wala aakhir me. Sirf `at` se sort karna kaafi hai; phir har member ke andar bhi order sahi hai.

**2. Har member ka ek card.**

```js
{
  $group: {
    _id: "$member",
    name: { $last: "$name" },
    last: { $last: { at: "$at", litres: "$litres" } },
    litres: { $push: "$litres" },
  },
}
```

- `$push` har document ki ek value list me daalta hai, aane ke order me.
- `$last` group ke aakhri document se value leta hai. Use poora object bhi de sakte ho, aur tab `at` aur `litres` pakka ek hi pour ke hote hain.
- `name` bhi sabse baad wale pour se aata hai. `_id` sirf number hai: usme naam bhi hota to jis member ki spelling theek hui, uske do card ban jaate.

**3. Phir se sort.** Groups khud kisi pakke order me nahi nikalte. Pehla `$sort` card ke andar ke liye tha, ye wala cards ke liye hai.

## Baad me sort kyun nahi

Group ke baad card me bani-banayi list hai, aur `$sort` stage sirf poore documents ko aage-peeche karta hai. Document ke andar ki list ko wo nahi badal sakta. (`$sortArray` badal sakta hai, par tab list me pal bhi hone chahiye.)

## Kaam par

`$push` se bani list har pour ke saath badhti hai, aur ek document 16 MB se bada nahi ho sakta. Ek mahine ke card ke liye ye bahut door hai. Das saal ke pours ke liye sirf sabse baad wale kuch rakho: `$lastN` yahi karta hai.

## Aam galtiyan

- **Sort hi nahi.** Jab tak pours samay ke order me likhe gaye, sab sahi dikhta hai, aur jis din koi centre apne pours der se bhejta hai, galat ho jaata hai.
- **`$push` ki jagah `$addToSet`.** Wo barabar values ko ek hi baar rakhta hai, aur kisi pakke order me nahi. 5 litres wali do subah ek ban jaati hain.
- **Aakhri pour ke liye `$max`.** Sabse bada pour sabse baad wala nahi hota.
- **Naam ke liye `$first`**, kyunki "wo to har jagah ek hi hai". Hai, jab tak koi use theek na kare.

## Poora solution

[[code-tabs]]
