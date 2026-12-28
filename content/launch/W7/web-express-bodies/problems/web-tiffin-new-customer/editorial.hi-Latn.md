## Idea

Body ek farmaish hai, sach nahi. Terminal ki ek line se koi bhi usme koi bhi field likh sakta hai. Isliye server jo fields leta hai unke naam likhta hai, aur baaki sab khud tay karta hai. Phir wo batata hai ki usne kya banaya: `201`, `Location` me address, aur naya customer apne number ke saath.

## Ek-ek kadam

**1. Teen fields naam se lo.** Jiska naam aapne nahi likha, wo andar aata hi nahi:

```js
const { name, area, rotis } = req.body;
```

**2. Customer ek hi baar banao.** Use `nextId()`, `0`, `false` aur `today()` ke saath ek variable me rakho. List, address aur jawab, teeno isi ek object ko lete hain, isliye teeno me hamesha ek hi baat hoti hai.

**3. Jawab do.** `status(201)` kehta hai ki kuch naya bana hai. `location(...)` header lagata hai, aur `json(customer)` customer bhejta hai.

## Aam galtiyan

- **`{ id: nextId(), balance: 0, ...req.body }`**: spread me baad wali field jeetti hai, isliye balance phir bhi bhejne wala hi tay kar deta hai.
- **`{ ...req.body, id: nextId(), balance: 0 }`** safe lagta hai, par jis field ke baare me abhi kisi ne socha nahi, jaise `discount`, wo phir bhi rakh li jaati hai. Jis din kitchen us field ko use karna shuru karega, kuch customers ke paas wo pehle se hogi.
- **`Location` ke liye `nextId()` dobara.** Har call naya number deta hai, isliye us address par koi nahi milta.
- **`rotis || 4`** `0` ko `4` bana deta hai. Kuch log sirf dal chawal lete hain.

## Poora solution

[[code-tabs]]

Ye galti itni aam hai ki iska apna naam hai: mass assignment.
