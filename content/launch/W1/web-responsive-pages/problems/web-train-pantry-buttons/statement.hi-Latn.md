Chalti train me kisi ka haath sthir nahi rehta. Pantry ke order page par plus, minus aur remove buttons sirf 24 px ke hain, aur yatri chai badhane ki jagah hata dete hain. **`style.css` me inhe angoothe se dabane layak banao.** HTML pakka hai.

`.icon-btn` buttons `.controls` me hain, har khaane ke liye ek row. Menu ke page links `.pages a` ek row me `.pages ul` ke andar hain. In sabke liye, har screen width par:

- Har button aur har link kam se kam `44px` chauda aur kam se kam `44px` ooncha hai.
- Ek row me do padosiyon ke beech kam se kam `8px` jagah hai, number `.qty` ke paas bhi.
- Andar ka icon bada nahi hota: har `svg` `16px` by `16px` hi rehta hai.
- Icon, ya page link ka number, apne button ke beech me hai.
- Koi row nahi tootti aur page kabhi sideways scroll nahi karta, 320 px se upar kisi bhi width par. 320 px par paanch page links ko 288 px milte hain.

Checks ye size 320, 375 aur 1024 px par naapte hain. Wo mouse pointer use karte hain, touch nahi.

Example: Veg thali ka minus button 24 × 24 se 44 × 44 ho jaata hai, aur uski chhoti line ab bhi 16 px chaudi hai, beech me.
