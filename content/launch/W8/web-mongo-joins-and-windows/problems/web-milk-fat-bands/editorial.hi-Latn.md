## Idea

Ye phir se group hai, par kisi value se nahi: us **range** se jisme value aati hai. Theek isi ke liye ek stage hai, `$bucket`. Aap use kinaare dete ho aur wo har pour ka band dhoondh leta hai.

## Ek-ek kadam

**1. Kinaare.** Paanch numbers se chaar bands bante hain:

```js
{
  $bucket: {
    groupBy: "$fat",
    boundaries: [3, 3.5, 4.5, 6, 10],
    default: "rest",
    output: { pours: { $sum: 1 }, litres: { $sum: "$litres" } },
  },
}
```

Neeche wala kinaara band ka hai, upar wala nahi. Isliye 3.5 doosre band me jaata hai aur 10 kisi me nahi, theek jaisa maanga gaya.

**2. Baaki sab.** `default` us group ka `_id` hai jisme wo sab jaata hai jiska koi band nahi: 2.5, 10, `null`, missing field. Iske bina aisa ek hi pour **poori report** ko fail kar deta hai. Iske naam ke liye text surakshit hai. Number ho to wo kinaaron ke beech nahi hona chahiye.

**3. Khaali bands.** `$bucket` `$group` jaisa hi hai: jis band me kuch nahi girta wo nikalta hi nahi. Jo pours hain hi nahi unke baare me database kuch nahi bata sakta, par bands aapko pata hain. Isliye apni kinaaron ki list par chalo aur dekho kya aaya:

```js
const found = new Map(rows.map(({ _id, ...sums }) => [_id, sums]));
```

Band ka `_id` uska neeche wala kinaara hai. Jo map me nahi hai use `0` aur `0` milta hai. Order bhi isi se mil jaata hai.

## Ek aur sahi tareeka

Har line ke liye ek `$match` aur `$group` bhi chalta hai, ya paanch hisson wala `$facet`. Aakhri line me dhyaan rakho: filter me `{ fat: { $lt: 3 } }` sirf numbers dhoondhta hai. Bina reading wale pours ko apni alag shart chahiye.

## Aam galtiyan

- **`$gte` aur `$lte` saath me.** Tab kinaare wala pour do bands me gina jaata hai, aur lines ka jod asli doodh se zyada nikalta hai.
- **`default` nahi.** Hafton tak sab theek chalta hai, jab tak machine ek ajeeb number na likh de.
- **`$bucketAuto`.** Wo kinaare khud chunta hai taaki bands lagbhag barabar bhare hon. Yahan kinaare diye hue hain.

Aisi har report ki ek jaldi jaanch: saari lines ke pours ka jod us din ke pours ke barabar hona chahiye.

## Poora solution

[[code-tabs]]
