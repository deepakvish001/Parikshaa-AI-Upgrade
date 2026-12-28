## Idea

Starter ko ek claim ke liye do writes chahiye: tins lo, phir claim likho. Kisi bhi do writes ke beech bijli ja sakti hai. Unka order palatne se bhi kaam nahi banta: tab ek aisa claim reh jaata hai jisne kuch liya hi nahi.

Transaction ek jawab hota. Yahan us se aasaan jawab hai. **MongoDB ek document ko poora badalta hai ya bilkul nahi.** To jo kuch saath badalna hai use ek hi document me rakho, aur ek write kaafi hai.

## Shape

```json
{ "_id": "diwali", "tins": 10, "claims": [{ "member": 14, "tins": 3 }] }
```

`left` kahin rakha nahi jaata. Wo total me se claims ghata kar nikalta hai, isliye dono kabhi alag baat nahi keh sakte.

## Ek-ek kadam

**1. Dono niyam ek hi update ke filter me.**

```js
{
  _id: id,
  "claims.member": { $ne: member },
  $expr: { $lte: [{ $add: [{ $sum: "$claims.tins" }, tins] }, "$tins"] },
}
```

- `"claims.member": { $ne: member }` tabhi baithta hai jab list ka **koi bhi** claim is member ka na ho. List abhi bani hi na ho tab bhi baithta hai.
- `$sum` document ke andar hi list ko jod deta hai; list na ho to 0.

**2. Claim ko `$push` karo.** Wo aakhir me jaata hai, isliye list aane ke order me rehti hai. Pehla `$push` list bana deta hai.

**3. Kuch nahi likha gaya? Drive se poocho kyun.** Pehle member ka apna claim dhoondo, uske baad hi "not enough left" kaho. Warna jiska claim pakka hai use bhi ghee khatam hote hi `409` milta hai.

## Dobara maangna safe kyun hai

Bijli jaane ke baad kisi ko nahi pata ki claim pahuncha ya nahi. Yahan us se fark nahi padta: pahuncha tha to member ko wahi `200` ke saath wapas milta hai; nahi to ab ban jaata hai. Jo request do baar bhejne se koi nuksaan na ho use **idempotent** kehte hain.

## Jab ek document kaafi nahi

Ek document zyada se zyada 16 MB ka ho sakta hai, aur har claim usi ek ko badalta hai. Kuch sau claims ke liye ye theek hai. Jo list badhti hi jaaye use apni collection chahiye, aur tab transaction bhi.

## Aam galtiyan

- **Pehle padho, phir likho:** das requests wahi das tins padhti hain.
- **Do writes, aur `catch` me "wapas le lo":** bijli chali jaaye to `catch` chalane wala koi nahi.
- **`$addToSet`:** `{ member: 14, tins: 2 }` aur `{ member: 14, tins: 3 }` barabar nahi hain, isliye dono andar chale jaate hain.

## Poora solution

[[code-tabs]]
