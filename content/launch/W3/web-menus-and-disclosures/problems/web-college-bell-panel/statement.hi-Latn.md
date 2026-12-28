Student page naye notices ko ek ghanti ke neeche rakhta hai. Unhe kholna aasaan hai; sahi waqt par band karna asli kaam hai. **`script.js` likho.** HTML aur CSS pakke hain.

Button `#bell` aur panel `#notices` ek saath `#notice-box` me hain. Band panel par `hidden` hota hai.

**Kholna.** Bell par click panel kholta hai, aur agla click use band karta hai. Focus bell par hi rehta hai. Panel khula ho to bell par `aria-expanded` `"true"` hai, warna `"false"`.

**Band karna**

| User kya karta hai | Tab focus kahan hai |
|---|---|
| `Escape` dabata hai, focus kahin bhi ho | bell par |
| `#notice-box` ke bahar click karta hai | jahan click ne rakha, jaise search field me |
| `Tab` ya `Shift+Tab` se `#notice-box` chhodta hai | page ke agle element par, jaise `Profile` |

Panel band ho to `Escape` kuch nahi karta: focus jahan hai wahin rehta hai.

**`Mark as read`**

- Uska `<li>` hat jaata hai, aur `#count` dikhata hai kitne notices bache.
- Panel **khula rehta hai**, aur focus heading `#notices-title` par jaata hai.
- Aakhri notice ke baad `#count` `0` hai, aur `#none` dikhta hai.

Panel ke andar ka click use kabhi band nahi karta, seedhe text par click bhi nahi.

**Example.** Panel kholo aur library wale notice ko read mark karo: panel ab bhi khula hai, do notices ke saath, aur `#count` `2` kehta hai. Search field me click karo: panel band hota hai, aur aap turant type kar sakte ho.
