Ramzan teen din ke mele me mitti ke bartan bechta hai. Har shaam use ek table chahiye: kya bika, aur kitna paisa aaya. **`fair-earnings.jsx` me component `FairEarnings` likho.** Baaki files fixed hain. Table ke upar ke buttons din chunte hain, aur tumhare component ko us din ka naam `day` me aur uski list `sales` me milti hai.

- `caption` me din ka naam hai. Head me Item, Price, Sold, Earned hain, jaise abhi hain.
- Body (`tbody`) me **har sale ki ek row** hai, list ke order me. Item row ki heading hai, `<th scope="row">`. Phir teen cells: `₹5`, `120` aur `₹600`. Earned matlab price guna sold. Jis item ke 0 bike, uski row bhi rehti hai aur `₹0` dikhati hai.
- Foot (`tfoot`) me **ek row** hai: row ki heading `Total`, id `pieces` wala cell jisme saare bike hue pieces hain, aur id `earned` wala cell jisme saara paisa hai.
- Jis din kuch nahi bika, us din **koi table nahi**. Class `empty` wala paragraph kehta hai `Nothing sold on Monday`, usi din ke naam ke saath.

Rakam bina comma ke likho.

**Example.** Saturday ko Water pot ki row me `₹150`, `4`, `₹600` hai. Foot me `Total`, `130`, `₹1680` hai.
