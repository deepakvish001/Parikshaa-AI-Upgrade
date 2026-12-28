## Idea

Pour kis line ka hai, ye do cheezein milkar tay karti hain, isliye group ka `_id` **do fields** wala object hai. Aur `thin` sirf kuch pours ki ginti hai: patle ke liye 1 jodo, baaki sab ke liye 0.

## Ek-ek kadam

**1. Do fields se group karo.**

```js
_id: { centre: "$centre", animal: { $ifNull: ["$animal", "cow"] } }
```

Pours tabhi saath aate hain jab dono barabar hon. `$ifNull` pehli value deta hai, ya doosri, jab pehli `null` ho ya ho hi nahi. Isliye purane khaate gaay ke doodh me mil jaate hain.

**2. Is pour ki limit.** `$cond` pipeline ke andar ka `if` hai: shart, tab, warna.

```js
{ $cond: [{ $eq: ["$animal", "buffalo"] }, 5.5, 3.5] }
```

Sawaal "buffalo?" hai, "cow?" nahi. Bina `animal` wala pour buffalo nahi hai, isliye use 3.5 milta hai. Ulta poochhne par use 5.5 milta.

**3. Sirf patle gino.**

```js
thin: { $sum: { $cond: [isThin, 1, 0] } }
```

**4. Sort karo aur naam do.** Dono values `_id` ke andar hain, isliye `"_id.centre"` aur `"_id.animal"` se sort karo, phir `$project` se unhe bahar nikaalo.

## Jaal: kuch-nahi har number se chhota hai

JavaScript me `undefined < 3.5` false hai. Aggregation expression me MongoDB kisi bhi do values ko compare kar leta hai, aur alag kism ki values ka ek pakka order hai: missing, phir `null`, phir numbers. Isliye jo pour kabhi test nahi hua uske liye `{ $lt: ["$fat", 3.5] }` **true** hai.

Sirf `null` jaanchne se kaam nahi banta, kyunki expression me missing field aur `null` ek cheez nahi hain: `fat` missing ho to `{ $ne: ["$fat", null] }` true hai. Jo chahiye wahi poochho: `{ $isNumber: "$fat" }`.

`$match` ya `find` ka filter alag chalta hai. Wahan `{ fat: { $lt: 3.5 } }` number ko sirf numbers se compare karta hai aur bina test wale pours ko chhod deta hai.

## Ek aur sahi tareeka

Yahan `$match` `$cond` ki jagah nahi le sakta: wo achhe pours ko phenk dega, aur unke saath unke litres bhi. Par `$switch` se har animal ki ek branch likh sakte ho; bakriyan bhi aa jayein to wo padhne me behtar hai.

## Aam galtiyan

- **`$lt` ki jagah `$lte`**: theek limit wala doodh patla ban jaata hai.
- **Label me `"cow"`, par limit kachchi field se**: tab purane khaaton ka dhyaan do jagah rakhna padta hai.

## Poora solution

[[code-tabs]]
