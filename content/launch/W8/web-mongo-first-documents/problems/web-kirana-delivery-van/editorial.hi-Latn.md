## Idea

Yahan do hisse hain: bahut saare documents ek call me bhejna, aur jo khola hai use wapas band karna.

Client database server tak ki khuli lines ka ek set hai. Jab tak koi line khuli hai, Node program ko khatam nahi karta, kyunki us par abhi bhi kuch aa sakta hai. Isliye jo script apna client band karna bhool jaaye, wo saara kaam karti hai, jawab print karti hai, aur phir bas baithi rehti hai.

## Ek-ek kadam

**1. Pehle khaali van.** `insertMany([])` error hai, isliye kuch bhi kholne se pehle `0` return kar do.

**2. Kholo, phir `try`.** Jo kuch bigad sakta hai wo sab `try` ke andar hai. Band karna `finally` me hai, jo `return` ke baad bhi chalta hai aur error ke baad bhi:

```js
const client = new MongoClient(process.env.MONGO_URL);
try {
  // work
} finally {
  await client.close();
}
```

**3. Sabke liye ek call.** `insertMany(items)` poori list ek message me bhejta hai. `await insertOne(item)` wala loop bhi wahi documents deta hai, par har item ke liye server tak jaata aur wapas aata hai. 500 items matlab 500 chakkar.

**4. Error ko jaane do.** Yahan `catch` nahi hai. `finally` client band karta hai, phir error `run.js` tak jaata hai, aur use pata hai ki kya kehna hai.

## Aam galtiyan

- **Sirf sab theek hone par band karna.** Jab koi `_id` mana ho jaata hai, `close()` wali line tak code pahunchta hi nahi, aur program theek usi kharaab din par atak jaata hai.
- **Error pakad kar `0` return karna.** Ho sakta hai do items andar ja chuke hon, aur dukaan ko bataya jaata hai ki sab theek hai aur ek bhi nahi gaya.
- **`items.forEach(async …)`.** `forEach` kisi ka intezaar nahi karta, isliye client band ho jaata hai jabki items abhi raaste me hain.

## Poora solution

[[code-tabs]]
