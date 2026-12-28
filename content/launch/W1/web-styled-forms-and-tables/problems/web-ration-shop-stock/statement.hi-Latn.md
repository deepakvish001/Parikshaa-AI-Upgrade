Meena ration shop chalati hai. Har shaam wo phone se do tables officer ko padh kar sunati hai: stock, aur kitne cards ko ration mila. Abhi uski nazar ek row se doosri par fisal jaati hai, aur numbers ek doosre ke neeche nahi aate. **Dono tables ko `style.css` me poora karo.** HTML pakka hai, aur wahi rules dono tables par sahi baithne chahiye.

**Saamaan aur dinon ki rows** (`tbody` ke andar ki rows)

- Pehli, teesri, paanchvi row aur isi tarah aage ki rows ko background `#e5ebfb` milta hai. Ye rang row ko hi do, yaani `tr` ko. Har table me ginti phir se shuru hoti hai.
- Beech wali rows ko koi rang nahi milta.
- Heading row gehri neeli (`#24345f`) rehti hai aur total row `#cdd7ef` rehti hai. Dono rang diye hue hain.

**Numbers ke columns**

- Har number cell ki class `num` hai, uske upar ki heading ki bhi aur neeche ke total ki bhi. Ye sab apne column ke right side par khade hote hain.
- Font se aise digits maango jo sab barabar chaude hon: har `.num` cell par `font-variant-numeric` ki value `tabular-nums` honi chahiye.
- Baaki saare cells left me hi rehte hain.

**Example.** Stock table me Rice, Sugar aur Salt rangeen hain, Wheat aur Toor dal nahi. "Left" ke neeche `853.5`, `94.0` aur `1,775.5` ke aakhri digits ek doosre ke neeche aate hain.
