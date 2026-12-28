Phool Ghar ke order form me tum chunte ho ki garlands kahan jaayenge. Jagah list me na ho, to `New address` ek chhota panel khole jisme uska apna form ho. **`place-field.tsx` aur `address-panel.tsx` likho.** Baaki files fixed hain. Id `place`, labels aur buttons ke text waise hi rakho.

- **Uski jagah.** HTML me form ke andar form nahi ho sakta. Isliye panel `index.html` ke `<div id="layer">` me hota hai, jabki `PlaceField` order form ke andar hai.
- **Khulna.** Panel ka role `dialog` aur naam `New address` hai, `aria-labelledby` ya `aria-label` se. Field `Address` khaali hota hai aur focus usme hota hai.
- **`Add address`**, ya field me `Enter`, address ko `Deliver to` ke aakhir me jodta hai aur use chunta hai. Panel band hota hai, aur focus `Deliver to` par hota hai. Jo address pehle se hai wo sirf chuna jaata hai.
- Khaali address, ya sirf spaces, kuch nahi jodta, aur panel khula rehta hai.
- **`Close`**, ya panel me `Escape`, use band karta hai aur kuch nahi jodta. Focus `New address` par hota hai.
- **Order rukta hai.** Sirf `Send order` use bhejta hai: tab tak `#sent` me `No order sent yet` hota hai. Order form me likha hua waise hi rehta hai.

Type error ke saath Submit pass nahi hota.

**Example.** `Gate 3, Lake Road` jodo. Wo chuna hua hai, aur `#sent` me ab bhi `No order sent yet` hai. 5 garlands ke saath `Send order` deta hai `Order 1: 5 x Marigold to Gate 3, Lake Road`.
