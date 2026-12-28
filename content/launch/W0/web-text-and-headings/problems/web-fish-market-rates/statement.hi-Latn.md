Meena ne apne papa ka machhli wala board online daala. Usne `Prawns <peeled>` type kiya, par page par sirf `Prawns` dikhta hai. Browser ke liye `<peeled>` ek tag hai. Aisa tag wo jaanta nahi, isliye kuch nahi dikhata.

Aisa nishaan **dikhana** ho to uska code likho. Code `&` se shuru hota hai aur `;` par khatam

- `&lt;` se `<` dikhta hai (less than), aur `&gt;` se `>` (greater than)
- `&amp;` se `&` dikhta hai. Khula `&` galti se koi code shuru kar sakta hai: isi liye title ke neeche ki line tooti hui hai.
- `&#8377;` se `₹` dikhta hai. Agar aapke keyboard par `₹` hai to seedha wahi type kar sakte ho.

**`index.html` me aisa karo ki page theek ye dikhaye:**

- Title ke neeche: `Fresh&not frozen`
- `Pomfret <fresh today>` aur `₹900`
- `Prawns <peeled>` aur `₹640`
- `Surmai <cut in slices>` aur `₹760`
- `Crab & squid` aur `₹480`

Har daam apne `<strong>` ke andar rahega, usme na `Rs` ho na space. In texts ka **har** `&` code se likho, wo bhi jo abhi theek dikhta hai. Title aur aakhri line waise hi rehne do.

Example. Page par `Tea & toast <hot>` dikhna hai, to file me likho:

```html
<p>Tea &amp; toast &lt;hot&gt;</p>
```
