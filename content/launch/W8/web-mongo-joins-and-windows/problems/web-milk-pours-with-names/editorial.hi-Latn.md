## Idea

Naam doosre collection me hain. `$lookup` har pour ke liye wahan jaata hai aur jo mile wo le aata hai. Uske jawab ki do baatein hi ye problem tay karti hain: wo **hamesha ek list** hota hai, aur kuch na mile to **khaali list**, error nahi.

## Ek-ek kadam

**1. Din, sahi order me.** `{ $match: { day } }` aur `{ $sort: { _id: 1 } }`. Inke baad ke stages pours ko ek-ek karke lete hain aur order wahi rakhte hain.

**2. Member ko lao.**

```js
{
  $lookup: {
    from: "members",
    localField: "member",
    foreignField: "_id",
    pipeline: [{ $project: { _id: 0, name: 1, village: 1 } }],
    as: "found",
  },
}
```

Ise aise padho: `members` me wo documents dhoondho jinka `_id` mere `member` ke barabar hai, aur unhe meri nayi field `found` me rakho. Chhoti `pipeline` mile hue documents par chalti hai aur sirf wo do fields rakhti hai jo hume chahiye.

**3. List ki jagah ek.** Pour 2 me ab `found: [{ name: "Anil Kamble", village: "Murgud" }]` hai. `{ $first: "$found" }` us object ko list se bahar nikaalta hai.

**4. Koi nahi mila.** Pour 3 me `found: []` hai. Khaali list ka pehla element *missing* hota hai, aur `$project` missing field ko chhod deta hai. `$ifNull` uski jagah kuch rakh deta hai:

```js
member: { $ifNull: [{ $first: "$found" }, null] }
```

## `$unwind` kyun nahi

`$unwind: "$found"` bhi list ko ek object bana deta hai. Par wo **har element ke liye** ek document deta hai, aur khaali list me koi element nahi: pour 3 gayab, uske 8 litres bhi, bina kisi error ke. `preserveNullAndEmptyArrays: true` se pour bach jaata hai, par field phir bhi missing rehti hai aur `$ifNull` tab bhi chahiye.

## Aam galtiyan

- **List list hi reh gayi**: `"member": [{ … }]`. Jo jawab padhega use `member[0].name` likhna padega.
- **Object haath se banana**, `member: { name: { $first: "$found.name" }, … }`: jo member chhod gaya uske liye isse `{}` milta hai, `null` nahi.
- **`$sort` nahi**: jab tak pours order me likhe gaye the tab tak sahi dikhta hai. Jo order aapne maanga nahi, MongoDB uska vaada nahi karta.

`$lookup` har pour ke liye `members` me ek baar dhoondhta hai. Yahan ye tez hai, kyunki `_id` par index hamesha hota hai.

## Poora solution

[[code-tabs]]
