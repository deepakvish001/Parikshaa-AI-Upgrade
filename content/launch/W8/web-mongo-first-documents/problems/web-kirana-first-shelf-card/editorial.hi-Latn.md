## Idea

Program ke variables tabhi tak rehte hain jab tak program chalta hai. Database ek doosra program hai jo chalta rehta hai aur jo do use sambhaal kar rakhta hai. Tumhara code us tak teen kadam me pahunchta hai, bade se chhote ki taraf:

- **client** database server tak ki line hai, `new MongoClient(address)`;
- **database** ek dukaan ki almaari hai, `client.db()`;
- **collection** us almaari ka ek dibba hai, `.collection("products")`.

Dibbe me documents jaate hain. Document JavaScript object ki tarah likha jaata hai, aur har field apna type rakhta hai: text text rehta hai, number number.

## Ek-ek kadam

**1. Types ka dhyaan.** `node add.js` ke baad ka har word text ban kar aata hai, isliye `price` yahan `"168"` hai. MongoDB use apne aap number nahi banata. Ye kaam khud karo, `Number(price)` se.

**2. True ya false.** `Number(stock) > 0` khud hi `true` ya `false` hai. `if` ki zaroorat nahi.

**3. Insert karo aur ruko.** Database doosra program hai, isliye uska jawab aane me thoda waqt lagta hai. `await` tab tak rukta hai jab tak card sach me rakh na liya jaaye:

```js
await products.insertOne({ name, price: Number(price), stock: Number(stock), onShelf: Number(stock) > 0 });
```

**4. `_id`.** Tumne diya nahi, isliye har document ko ek naya mila, ek `ObjectId`. Isi wajah se ek hi naam ke do card saath reh sakte hain.

## Aam galtiyan

- **Daam ko text ki tarah rakhna.** Print karne par sahi dikhta hai, par baad me "100 rupaye se kam wale saamaan" me wo nahi milega.
- **Object ko doosre object ke andar rakhna**, `insertOne({ product })`. Tab document me ek hi field `product` hota hai, aur `name` hota hi nahi.
- **`_id: 1` dena.** Pehla card chala jaata hai. Doosra mana ho jaata hai, kyunki ek `_id` ek hi baar chalta hai.
- **`await` bhoolna.** Tab program line band kar deta hai jabki card abhi raaste me hai.

## Poora solution

[[code-tabs]]
