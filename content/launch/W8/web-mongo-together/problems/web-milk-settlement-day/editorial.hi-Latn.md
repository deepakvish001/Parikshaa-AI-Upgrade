## Idea

Chaar writes ek saath ki hain, isliye wo ek transaction me jaati hain. Ye aasaan aadha hai. Mushkil aadha ek aisi line hai jise log padh kar aage badh jaate hain: **`withTransaction` aapka function ek se zyada baar chala sakta hai.** Pehli baar jo likha gaya use database wapas le leta hai. Pehli baar kahin aur jo hua, use wo wapas nahi le sakta: ek SMS, ya memory me rakha koi total.

## Dobara kab chalta hai?

Saare settlements wahi `counters` aur `cash` documents badalte hain. Do ek saath khule hon to ek ko *write conflict* milta hai, uska likha sab wapas ho jaata hai, aur driver aapka function phir se bulata hai. Khud commit bhi lautaya ja sakta hai, jab aapki aakhri line chal chuki ho. Tab bhi driver shuru se chalata hai.

## Ek-ek kadam

**1. Andar sirf database calls, har ek session ke saath.**

```js
await payments.insertOne(payment, { session });
```

Jis call me `{ session }` nahi wo transaction ka hissa nahi. Baaki sab wapas ho jaata hai, wo reh jaati hai.

**2. Har baar zero se shuru.** `unpaid`, `paise` aur `payment` function ke andar bante hain, isliye doosri baar khaate naye sire se padhe jaate hain.

**3. Rokna ho to throw karo.** Cash kam ho to error throw karo. `return` karoge to driver ke liye function theek se khatam hua, aur ab tak jo likha hai use wo commit kar deta hai, jaise ek kharch ho chuka number.

**4. Number bhi isi ka hissa hai.** Counter usi transaction me badhta hai, isliye fail hua settlement apna number lauta deta hai. Iski keemat: settlements ko ek doosre ka intezaar karna padta hai. Ye wahin karo jahan gap allowed nahi.

**5. SMS commit ke baad.**

```js
payment = await session.withTransaction(() => writePayment(member, session));
sendSms(payment);
```

`await` khatam hua, matlab payment pakka khaate me hai.

## Kya abhi bhi khula hai

Program commit aur SMS ke beech band ho jaaye to SMS kho jaata hai. Kaam par log usi transaction me ek document "SMS bhejna hai" likhte hain, aur doosra program use bhej kar us par tick lagata hai.

## Aam galtiyan

- **SMS andar ki aakhri line me.** Commit us line ke baad hota hai, aur fail ho sakta hai.
- **Bahar rakhe variable me jodna:** doosri baar sab kuch ek baar aur jud jaata hai.
- **Transaction ke andar `Promise.all`:** ek session me saath-saath calls ko driver support nahi karta.

## Poora solution

[[code-tabs]]
