## Idea

Ek hi disha me chalo: **filter karo, phir group banao, phir jodo**. Groups un parcels se bante hain jo mile, to har heading aur har weight usi ki baat karta hai jo dikh raha hai. Baad me kuch theek nahi karna padta.

## Kadam-kadam

**1. Filter karo.** `found` me wo parcels hain jinke naam me search text hai, dono chhote aksharon me.

**2. Blocks ke naam nikaalo.** `Set` har value ko ek hi baar rakhta hai:

```js
const names = [...new Set(found.map((parcel) => parcel.block))].sort();
```

Bina match wala block `found` me nahi hai, isliye `names` me bhi nahi hai.

**3. Har naam ka section banao.** Uske parcels hain `found.filter((parcel) => parcel.block === name)`. Filter order nahi badalta, isliye wo aane ke order me hi rehte hain.

**4. Jodo, aakhir me round karo.** Decimal numbers me bahut chhoti galtiyan hoti hain: `0.1 + 0.2 + 0.3` hota hai `0.6000000000000001`. Pehle jodo, phir `toFixed(1)` se likho. Wo `3` ko `3.0` bhi bana deta hai.

**5. Message.** Wo bhi `found` ke baare me hai. Dono haalat me use text do, warna purani line reh jaati hai.

## Aam galtiyan

- **Blocks jaise aaye waise.** `sort` ke bina Narmada sabse upar hai, kyunki uska parcel sabse pehle aaya.
- **Seedha jod page par.** Ganga ko `0.6000000000000001 kg` milta hai, aur Narmada ko `3 kg`.
- **Total poore data se.** `meera` ke liye heading kehti hai `Ganga, 3 parcels`, aur neeche ek hi row hoti hai.
- **Blocks ke naam `PARCELS` se.** Search ke baad `Betwa, 0 parcels` ek khaali dabbe ki tarah page par reh jaata hai.

## Poora solution

[[code-tabs]]
