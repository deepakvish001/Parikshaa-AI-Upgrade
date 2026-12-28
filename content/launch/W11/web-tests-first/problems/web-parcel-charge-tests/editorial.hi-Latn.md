## Sochne ka tareeka

Test ek aisa sawaal hai jiska jawab tumhe pehle se pata hai. Table se pata hai ki 1200 g ke ₹75 lagte hain. To code se poocho, aur compare karo. Agle mahine koi ye rule tod de to test use turant bata dega, bina koi parcel taule.

Table me teen rows hain, yaani teen rules, aur har ek ko apna sawaal chahiye. 300 g wala test 4500 g ke baare me kuch nahi jaanta.

## Ek test, teen kadam

```js
test("a parcel of 1200 g costs 75 rupees", () => {
  const grams = 1200;                  // prepare

  const charge = parcelCharge(grams);  // do

  assert.equal(charge, 75);            // compare
});
```

`75` **table** se aata hai, code chala kar uska print copy karne se kabhi nahi. Copy kiya hua jawab bas itna saabit karta hai ki code wahi karta hai jo karta hai.

Test red hone par tum uska **naam** padhte ho. "a parcel of 1200 g costs 75 rupees" batata hai ki kya toota; "test 2" kuch nahi batata.

## Red test kaisa dikhta hai

Beech wali row gayab ho jaaye to report me ye lines hoti hain:

```text
not ok 2 - a parcel of 1200 g costs 75 rupees
    40 !== 75
```

Pehle jo nikla, phir jo chahiye tha. Isiliye `assert.equal` me code ka jawab pehle aata hai. Program ka exit code bhi `0` nahi hota, aur isi se doosre programs ko pata chalta hai ki kuch fail hua.

## Aam galtiyan

- **Call kiya, compare nahi.** `console.log(charge)` number print karta hai, par use koi jaanchta nahi. Bina `assert` ka test tab tak green rehta hai jab tak code crash na ho.
- **Kam poochna.** `assert.ok(charge > 75)` ₹195 par bhi khush hai. Exact jawab pata hai to usi se compare karo.
- **`/strict` ke bina `node:assert`.** Uska `equal` `==` se compare karta hai, isliye text `"75"` bhi number `75` ki jagah chal jaata hai. `node:assert/strict` me nahi chalta.
- **Galat row padhna.** Tab test sahi code par red hota hai. Test fail ho to dono sawaal poocho: code galat hai, ya test?

## Poora solution

[[code-tabs]]
