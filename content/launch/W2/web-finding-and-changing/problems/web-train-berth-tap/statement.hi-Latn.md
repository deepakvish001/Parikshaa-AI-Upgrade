Harish raat ke liye coach ki drawing par tap karke ek berth chunta hai. **`script.js` me function `onTap(spot)` likho**.

`page.js` har tap par ise bulata hai. `spot` ungli ke neeche ka sabse chhota element hai. Wo berth ho sakta hai, ya uska number, shabd, chhota bed, bed ke andar ki line. Wo farsh ya kisi bay ka title bhi ho sakta hai.

Har berth par class `berth`, `data-number` aur `data-kind` hai. Wo ek `.bay` ke andar hai, aur har bay ka apna `.bay-title` hai.

**Berth ke bahar tap** kuch nahi badalta.

**Class `booked` wali berth par tap:** `#message` kehta hai `Berth 4 is taken`. Aur kuch nahi badalta.

**Class `ladies` wale bay ki kisi aur berth par tap:** `#message` kehta hai `Berth 17 is kept for ladies`. Aur kuch nahi badalta.

**Khaali berth par tap:**

- Is berth ko class `mine` milti hai. Ye ek hi berth par ho sakti hai, isliye pichhli wali se hat jaati hai.
- `#ticket` number, kind aur bay ka title batata hai: `Berth 12, Lower, Bay 2`.
- `#message` khaali hai.

Chuni hui berth par doosra tap use waisa hi rakhta hai.

**Example.** Berth 12 ke shabd `Lower` par tap poori berth ko mark karta hai. Uske baad berth 4 par tap sirf message dikhata hai: mark aur ticket waise hi rehte hain.
