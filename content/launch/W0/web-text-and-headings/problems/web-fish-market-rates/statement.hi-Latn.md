**`index.html` me page theek ye dikhaye:**

- Title ke neeche: `Fresh&not frozen`
- `Pomfret <fresh today>` aur `₹900`
- `Prawns <peeled>` aur `₹640`
- `Surmai <cut in slices>` aur `₹760`
- `Crab & squid` aur `₹480`

Abhi page sirf `Prawns` dikhata hai, kyunki browser `<peeled>` ko ek anjaan tag samajhta hai. Aisa nishaan **dikhane** ke liye uska code likho, `&` se `;` tak:

- `&lt;` se `<` dikhta hai, aur `&gt;` se `>`
- `&amp;` se `&`. Khula `&` galti se code shuru kar sakta hai: isi liye title ke neeche ki line tooti hai.
- `&#8377;` se `₹`. Seedha sign bhi type kar sakte ho.

Har price apne `<strong>` ke andar rahe, na `Rs`, na space. In texts ka **har** `&` code se likho, wo bhi jo abhi theek dikhta hai. Title aur aakhri line wahi.

Example. `Tea & toast <hot>` dikhane ke liye file me:

```html
<p>Tea &amp; toast &lt;hot&gt;</p>
```
