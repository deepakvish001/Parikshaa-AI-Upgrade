## Idea

`$group` har alag `_id` ke liye ek document banata hai. Agar `_id` **har** pour ke liye ek hi ho, to group bhi ek hi banega: poora din. Isliye wahan ek pakki value likho; riwaaj ye hai ki wo value `null` ho.

## Ek-ek kadam

**1. Din rakho**, `$match` se, pehle ki tarah.

**2. Sabka ek hi group:**

```js
{
  $group: {
    _id: null,
    litres: { $sum: "$litres" },
    pours: { $sum: 1 },
    averageFat: { $avg: "$fat" },
    least: { $min: "$litres" },
    most: { $max: "$litres" },
  },
}
```

`$avg`, `$min` aur `$max` bhi `$sum` ki tarah chalte hain: har ek poore group me ek field ko dekhta hai.

**3. `_id` hatao.** Group me `_id` hamesha hota hai, yahan `null`. `{ $project: { _id: 0 } }` use hata deta hai aur baaki sab rakhta hai.

**4. List se object.** `aggregate` hamesha list deta hai, chahe ek hi document aa sakta ho. Object `rows[0]` hai.

**5. Jis din koi nahi aaya.** Lagta hai ki zeros se bhari ek line milegi. Par `$group` tabhi group banata hai jab koi document aaye, aur yahan ek bhi nahi aata. List `[]` hai, aur `rows[0]` `undefined` hai. Isliye khud batao ki aisa din kaisa dikhta hai:

```js
return { day, ...(rows[0] ?? NOTHING) };
```

`??` daayin taraf ki value tabhi leta hai jab baayin taraf `undefined` ya `null` ho.

## `null` kyun, 0 kyun nahi

Kul 0 litres sach hai: kuch nahi aaya. Sabse chhota pour 0 sach nahi hai: iska matlab hoga ki koi khaali can lekar aaya tha. `null` kehta hai "aisa koi number hai hi nahi".

## Aam galtiyan

- **`rows[0]` ko waise hi bhej dena.** Khaali din par Express `200` bhejta hai jisme kuch nahi hota, aur JSON padhne wala page toot jaata hai.
- **Centres ke average ka average.** Kagal me teen pours aur Murgud me ek ho, to wo ek pour baaki teeno ke barabar gina jaayega. Average seedha pours par nikalo.
- **Least aur most ke liye `$first` aur `$last`.** Ye pehla aur aakhri aane wala document dete hain, sabse chhota aur sabse bada nahi.

## Poora solution

[[code-tabs]]
