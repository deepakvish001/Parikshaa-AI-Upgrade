## Sochne ka tareeka

Code jo wapas deta hai uske hisse hain: chaar fields wala object, kai pins wali list. Ek-ek hissa compare kar sakte ho, par tab har hissa yaad rakhna padta hai, aur jo bhool gaye wahi toot-ta hai. Behtar hai ki **poora** jawab ek baar likho, aur ek hi baar me compare karo.

## Wahi cheez, ya wahi content?

`assert.equal` `===` ki tarah kaam karta hai. Do objects ke liye iska sawaal hai: kya ye bilkul wahi ek object hai?

```js
assert.equal({ pin: "560001" }, { pin: "560001" });      // fails
assert.deepEqual({ pin: "560001" }, { pin: "560001" });  // passes
```

`readSlip` ka banaya object aur test me tumhara likha object hamesha do alag objects hain. Isliye code sahi ho tab bhi `equal` red hota hai. `assert.deepEqual` andar jaakar har field aur list ki har jagah compare karta hai. Ek field kam ya zyada ho to bhi red.

- Ek value (number, text, `true`): `equal`.
- Object ya list: `deepEqual`.

## Text ya number

Pin code number jaisa dikhta hai, par do pin codes ko koi jodta nahi. Wo digits se bana ek naam hai, isliye text rehta hai. `node:assert/strict` ka `deepEqual` `"560001"` aur `560001` ka fark dekhta hai. Seedhe `node:assert` wala nahi dekhta.

## List ka order hota hai

Aisi lines lo jinke pins alag hon, warna ulti list bhi sahi lag sakti hai. Sirf length itna hi batati hai ki kuch gina gaya.

```js
assert.deepEqual(pinsOf(lines), ["682001", "600004", "411001"]);
```

## Aam galtiyan

- **Do objects par `assert.equal`.** Report kehti hai "Values have same structure but are not reference-equal". Matlab: tumhe `deepEqual` chahiye tha.
- **`assert.ok(slip)`.** Har object true hota hai, khaali wala bhi.
- **Sirf kuch fields.** Naam ke spaces bache rehte hain aur test green rehta hai.
- **`JSON.stringify` ke texts compare karna.** Wahi fields doosre order me hon to text badal jaata hai, aur test sahi code par red ho jaata hai. `deepEqual` ko fields ke order se fark nahi padta.

## Poora solution

[[code-tabs]]
