Sharma aunty kaagaz par dekhna chahti hain ki dukaan me kya-kya hai. Cards collection `products` me hain, har ek me `name`, rupaye me `price`, `stock` aur `onShelf`.

**`shelf.js` poora karo**, taaki `node shelf.js` har product ki ek line print kare aur phir do ginti wali ek line:

```
Toor dal 1 kg: ₹168
Haldi 100 g: ₹38
Kala namak 200 g: ₹22
3 items, 2 on the shelf
```

- Products ki lines kisi bhi order me aa sakti hain. Ginti wali line sabse aakhir me aati hai.
- Daam waisa hi print karo jaisa rakha hai: `62.5` ban jaata hai `₹62.5`.
- Pehli ginti saare products ki hai. Doosri unki jinka `onShelf` `true` hai. Ye field aunty khud tick karti hain: ho sakta hai das packet peeche ke kamre me pade hon aur shelf par ek bhi nahi.
- Khaali dukaan sirf `0 items, 0 on the shelf` print karti hai. 1 ke liye bhi words wahi rehte hain: `1 items`.

Naya kya hai: `find()` tumhe documents nahi deta. Wo ek **cursor** deta hai, ek tarah ka bookmark, jahan se documents abhi laane baaki hain. `await cursor.toArray()` un sabko ek normal list bana kar laata hai. Aur `await products.countDocuments()` ginti database se karwata hai. Use `{ name: "Haldi 100 g" }` jaisa object do, to wo sirf us value wale documents ginta hai.

File database ko pehle se kholti aur band karti hai.
