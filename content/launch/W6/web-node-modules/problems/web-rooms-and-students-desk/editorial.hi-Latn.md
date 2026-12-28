## Idea

Node module ko do kadam me load karta hai. Pehle wo har `import` ke peeche jaata hai, un files tak jo kuch import nahi karti. Phir files ko neeche se upar chalata hai, **har ek ko ek baar**. Jo do files ek doosre ko import karti hain unka koi neeche hota hi nahi: ek ko tab chalna padta hai jab doosri shuru bhi nahi hui.

## Yahan kya hua

`desk.js` ne `rooms.js` maanga, usne `students.js` maanga, aur usne phir se `rooms.js`. Us par Node pehle se laga hai, isliye use doosri baar shuru nahi karta. Wo pehle `students.js` chalata hai, jiski line `Object.keys(beds)` ko `beds` chahiye, ek aisi file se jo abhi chali hi nahi. Jis `const` ko value nahi mili use padh nahi sakte, isliye error aata hai.

`freeBeds` isi tarah fail kyun nahi hota? Us shabd `function` se likha function apni file ke chalne se pehle taiyaar hota hai, aur wo call baad me hota hai, jab order aata hai. Isliye gol chakkar hamesha error nahi hota. Wo intezaar karta hua error hai: do imports ki jagah badlo, aur wo gir jaata hai.

## Ek-ek kadam

**1. Dhoondho ki dono ko kya chahiye.** Kisi desk ko asal me doosre ki file nahi chahiye. Dono ko register chahiye.

**2. Use apni alag file do**, jo kisi desk ko import nahi karti:

```js
export const register = openRegister();
```

Ab ek neeche hai, aur `register.js` hamesha pehle chalti hai.

**3. Dono me import karo.** Wo line ek baar chalti hai, aur har import karne wale ko wahi object milta hai, copy nahi. Isliye `rooms.js` me joda gaya cot `students.js` me dikhta hai.

**4. Chakkar kaato.** `rooms.js` students ko khud register me ginta hai. Sirf `students.js` ab bhi `rooms.js` import karta hai, ek hi taraf.

## Aam galtiyan

- **`Object.keys(beds)` ko function me daal dena, aur bas.** Error gaya, par register ab bhi do baar khulta hai, aur har desk ke paas apni alag kitaab hai.
- **Register kholne wala function export karna.** Module ki lines ek baar chalti hain, function ki lines har call par.
- **Register ek desk ko de dena.** Jab tak `rooms.js` pehle import ho tab tak chalta hai, raat ke desk par ruk jaata hai.
- **List share karna, phir use badal kar nayi rakhna.** `register.students = …` ke baad jisne purani list rakhi wo ab bhi Kabir ko ginta hai. Wo object share karo jisme list hai, ya list ko wahin badlo.

Kaam par ye saajhi cheez database connection ya settings hoti hai, `db.js` jaisi file me: ek baar khulti hai, har jagah import hoti hai. Jab do files ek doosre ko import karein, poochho ki dono ko kaun si teesri cheez chahiye.

## Poora solution

[[code-tabs]]
