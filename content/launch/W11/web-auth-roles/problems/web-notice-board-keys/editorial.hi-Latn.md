## Idea

Band route ke aage do alag sawaal khade hote hain. **Aap kaun ho?** aur **kya aap yeh kar sakte ho?** HTTP ke numbers inhe alag rakhte hain, bhale unke naam isme madad nahi karte:

- `401` kehta hai: main aapko nahi jaanta. Login karo aur phir try karo. Page apna login form dikha sakta hai.
- `403` kehta hai: main aapko jaanta hoon, aur jawab na hai. Dobara login karne se kuch nahi badlega.

## Ek-ek kadam

**1. Middleware banane wala function.** Har route ko alag roles chahiye, par kaam ek hi hai. Isliye `only` roles leta hai aur ek function wapas deta hai jo unhe yaad rakhta hai:

```js
export function only(...roles) {
  return (req, res, next) => { /* sees roles */ };
}
```

`only("secretary")` ek baar chalta hai, server ke start par. Andar wala function har request par chalta hai. Har call ke apne `roles` hain, isliye ek route ki list doosre ki list ko nahi chhooti.

**2. Pehle kaun, phir kya kar sakta hai.** Role padhne se pehle person ko dekho. Ulta karoge to `req.person.role` `null` par toot jaayega, ya anjaan aadmi `403` sunega aur kabhi nahi jaanega ki login se kaam ban jaata.

**3. Poora shabd compare karo.** **List** par `roles.includes(role)` ek barabar element dhoondhta hai. **Text** par `includes` ek tukda dhoondhta hai, isliye `"secretary-helper".includes("secretary")` true hai, aur helper ke paas secretary ki chaabiyan aa jaati hain.

**4. Ruko.** Har mana karne se pehle `return` likho. Uske bina function `next()` tak chala jaata hai: jawab na kehta hai, aur notice phir bhi gayab hai.

## Attacker kya try karta hai

Wo aapka page use hi nahi karta. Wo `DELETE /notices/1` khud bhejta hai, isliye chhupa hua button kuch nahi bachata. Wo body me `"role": "secretary"` bhi jod deta hai. Yeh sirf uski ichchha hai. Role server ki apni list se aata hai.

## Aam galtiyan

- **Sirf pehla role compare karna.** Tab tak chalta hai jab tak kisi route ke do roles na hon.
- **Roles ko `only` ke bahar ek variable me rakhna.** Phir aakhri route sabke liye faisla karta hai.
- **Yahi check har route ke andar dobara likhna.** Ek din koi use bhool jaata hai.

Kaam par log yeh chhota function aksar khud likhte hain. Bade apps ek right poochte hain, jaise `notice:delete`, aur ek table rakhte hain jo batati hai ki wo kis role ke paas hai. Asli server me log aur unke roles database me hote hain, aur har inkaar log me likha jaata hai.

## Poora solution

[[code-tabs]]
