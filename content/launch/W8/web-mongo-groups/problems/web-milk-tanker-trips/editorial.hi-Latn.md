## Idea

`$group` documents ko jodta hai, par yahan cans document ke **andar** ek list me hain. `$unwind` list ko khol deta hai: teen cans wali trip teen documents ban jaati hai, aur har ek ke `cans` me ek can hota hai. Uske baad ye baaki groups jaisa hi group hai.

## Centres

```js
{ $unwind: "$cans" },
{ $group: { _id: "$cans.centre", cans: { $sum: 1 }, litres: { $sum: "$cans.litres" } } },
```

Khaali list se ek bhi document nahi nikalta, aur jo list hai hi nahi usse bhi nahi. Is report ke liye yahi sahi hai: can nahi, to line nahi.

## Trips

Yahan wahi aadat data kho deti hai: `T-103` report se gayab ho jaata, aur kisi ko error bhi nahi milta. `$unwind` ko batao ki aisi trip rakhe:

```js
{ $unwind: { path: "$cans", preserveNullAndEmptyArrays: true } }
```

Ab `T-103` ek document ban kar nikalta hai, `cans` field ke **bina**. Litres apne aap sahi hain, kyunki `$sum` jo nahi hai use chhod deta hai. Ginti sahi nahi: `$sum: 1` documents ginta hai, aur ek document to hai. Isliye wahin gino jahan can ho:

```js
cans: { $sum: { $cond: ["$cans", 1, 0] } }
```

`$cond` ko "agar, to, warna" padho; jo field nahi hai wo false maani jaati hai.

`$group` ke documents ka koi pakka order nahi hota, isliye `$sort` uske baad aata hai. Phir `$project` `_id` ko sahi naam deta hai.

## Trips ka chhota tareeka

Ek trip andar jaati hai aur ek line baahar aati hai, isliye list kholne ki zaroorat hi nahi:

```js
{ $project: {
  _id: 0, trip: "$_id",
  cans: { $size: { $ifNull: ["$cans", []] } },
  litres: { $sum: "$cans.litres" },
} }
```

`$size` list ko ginta hai. Ek bhi trip me list na ho to wo **poori** report ko error se rok deta hai, isliye `$ifNull` pehle wahan `[]` rakh deta hai. `$unwind` tab lo jab kai lists ki cheezein naye groups me milni hon, jaise centres me.

## Aam galtiyan

- **Trips ke liye seedha `$unwind`**: khaali trips chupchaap gayab.
- **Centres ke liye bhi khaali trips rakhna**: tab ek line aati hai jiska centre `null` hai.
- **Akela `$size: "$cans"`**: pehle purane document tak hi theek.

Report me lines kam hon to sabse pehle `$unwind` dekho.

## Poora solution

[[code-tabs]]
