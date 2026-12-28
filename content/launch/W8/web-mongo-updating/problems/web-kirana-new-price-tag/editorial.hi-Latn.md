## Idea

Card badalne ke liye MongoDB ko do baatein batani hoti hain: **kaunsa** card, aur uske saath **kya** karna hai. Pehli baat filter hai, bilkul `findOne` wala. Doosri ek order hai, jaise `$set`, jiska matlab hai "ye fields likh do aur baaki ko mat chhuo".

Card ko padhkar, JavaScript me badalkar wapas bhejne ki zaroorat nahi. Database wahin kaam kar deta hai jahan card rakha hai.

## Ek-ek kadam

**1. Order.** `$set` ko ek object do jisme likhne wale fields hon. Jo field pehle se hai use nayi value milti hai. Jo nahi hai wo ban jaata hai, aur `offer` ko yahi chahiye.

```js
const result = await products.updateOne({ _id: id }, { $set: { price } });
```

**2. Result padho.** `updateOne` tumhe card nahi deta. Wo ek chhoti si report deta hai jisme do numbers hain:

- `matchedCount`: filter ko kitne cards mile, 0 ya 1;
- `modifiedCount`: unme se kitne sach me badle, 0 ya 1.

**3. Teen cases.** Kuch match nahi hua: aisa card hai hi nahi, isliye `null`. Match hua aur badla bhi: `{ changed: true }`. Match hua par badla nahi: card me yahi value pehle se thi, isliye `{ changed: false }`.

## Aam galtiyan

- **`replaceOne(filter, { price })` lagana.** Ye poora card phenk deta hai aur sirf `_id` aur `price` bachte hain. Naam aur stock gaye.
- **`modifiedCount` 0 hone par 404 dena.** Ho sakta hai card wahin ho aur us par yahi daam pehle se likha ho. Card hai ya nahi, ye sirf `matchedCount` batata hai.
- **`updateOne` ko seedha object dena**, `{ price }`, bina `$set` ke. Driver error dekar mana kar deta hai, taaki pehli wali galti na ho.
- **Hamesha `{ changed: true }` lautana.** Error nahi aaya, par iska matlab ye nahi ki kuch badla.

## Poora solution

[[code-tabs]]
