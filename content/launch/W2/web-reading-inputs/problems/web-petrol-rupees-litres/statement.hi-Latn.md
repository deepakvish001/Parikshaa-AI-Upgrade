Pump par ek kehta hai "₹500 ka petrol", agla kehta hai "10 litre diesel". **`script.js` likho** taaki pump dono samjhe, har key par doosra number nikaale.

Page par select `#rate` (Fuel) hai aur do text fields, `#rupees` (Rupees) aur `#litres` (Litres). Chune hue fuel ki `value` ek litre ka daam hai: `105`, `92.5` ya `112.4`.

**Jab koi type kare**

- `#rupees` me: `#litres` utne me kitne litre aate hain.
- `#litres` me: `#rupees` unka daam kitna hai.
- Nikaale gaye number me dot ke baad hamesha do digits hain, round karke: `4.76`, `925.00`.
- Jis field me type ho raha hai use script **kabhi nahi** badalta: `500` `500` hi rehta hai.

**Jab fuel badle**

- Jo number **sabse aakhir me type** hua wo waisa hi rehta hai, aur doosra dobara nikaala jaata hai. Field me sirf click karna type karna nahi hai.

**Jab nikaalne ko kuch na ho**

- Type wali field khaali ho, ya usme 0 se bada number na ho (`0`, `-5`, `abc`), to doosri field khaali ho jaati hai. Tab naya fuel kuch nahi badalta.

**Example.** Fuel petrol hai, aur koi Rupees me `500` type karta hai: Litres `4.76` dikhata hai. Wo diesel chunta hai: Rupees `500` rehta hai, aur Litres `5.41` dikhata hai. Ab wo Litres me `10` type karta hai, aur Rupees `925.00` dikhata hai.
