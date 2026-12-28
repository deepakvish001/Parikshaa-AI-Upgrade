Har subah Sharma Kirana Store par ek van rukti hai, aur Imran uski list ek file me type karta hai. Poori list ek hi baar me collection `products` me jaani chahiye.

**`unload.js` me `unload(items)` poora karo.** Use list milti hai, wo har item ko jaisa hai waisa `products` me daalta hai, aur batata hai ki kitne andar gaye. Taiyaar file `run.js` list padhti hai aur tumhara number print karti hai:

```
node run.js morning.json
```

`Added 3` print karta hai.

Do cheezein nayi hain:

- `insertMany(list)` documents ki poori list ek hi message me daal deta hai. Uske result me number `insertedCount` me hota hai.
- Is baar **client tum khud khologe**, `new MongoClient(process.env.MONGO_URL)` se, aur use `await client.close()` se band bhi karoge. Khula client program ko zinda rakhta hai, isliye wo kabhi khatam nahi hota. `run.js` 1 second ruk kar use ek message ke saath rok deta hai.

Rules:

- Khaali van, `[]`: `0` return karo aur kuch mat jodo. MongoDB khaali list insert karne se mana karta hai.
- Koi item apna `_id` saath la sakta hai. Agar wo `_id` pehle se liya hua hai, to MongoDB us item ko mana karta hai aur `insertMany` error throw karta hai. Usse pehle wale items andar rehte hain. Error ko `run.js` tak jaane do, jo use print karke exit code 1 ke saath khatam hota hai. Client is haal me bhi band hona chahiye.
