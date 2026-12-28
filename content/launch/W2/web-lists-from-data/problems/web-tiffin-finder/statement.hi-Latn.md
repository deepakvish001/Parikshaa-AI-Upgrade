Asha Aunty aaj aath tiffin banati hain, aur bhookhe students ko apna jaldi chahiye. **`script.js` likho** taaki list me sirf wahi dikhe jo search aur `Only veg` box se mel khaata hai. Tiffins `data.js` ke `TIFFINS` me hain; us file ko tum badal nahi sakte.

**List.** `#list` me mel khaane wale har tiffin ka ek `<li>` hai, `TIFFINS` ke order me. Uska text hai naam, ek space aur daam: `Rajma chawal ₹90`. Page khulte hi aathon wahan hain.

**Kya mel khaata hai**

- Naam me search text kahin bhi ho. Bade aur chhote akshar ek hi hain: `DOSA` se `Masala dosa` milta hai.
- Search text ke aage aur peeche ke spaces nahi gine jaate. Khaali search har tiffin se mel khaata hai.
- `Only veg` par tick ho to tiffin me `veg: true` bhi hona chahiye. Dono niyam saath chalte hain, chahe aakhir me jo bhi badla ho.

**Upar wali line.** `#count` batata hai kitne dikh rahe hain: `8 tiffins`, ya ek ho to `1 tiffin`. Ek bhi na ho to list khaali hai aur `#count` kehta hai `No tiffin found for "pizza"`, search text ke saath jaisa type hua, bahar ke spaces hata kar. Jo bhi type hua wo saade text ki tarah dikhta hai, chahe wo HTML jaisa lage, jaise `<b>hi</b>`.

Page har key ke saath badalta hai, aur box par tick lagate ya hatate hi turant.
