Neelkadavu jetty ka ticket page dikhne me sahi hai, par Tab dabao to focus koodta hai: pehle `Buy for ₹30`, phir `+`, phir wapas upar. HTML galat order me hai, aur CSS use chhupa raha hai. **`index.html` me order theek karo, aur phir `style.css` ke end ke rules.** Dono files badal sakte ho.

**Log kya dekhte hain**, upar se neeche aur left se right:

| Hissa | Screen par order |
|---|---|
| `.trip`, 800 px se kam | `.trip-name`, `.trip-picture`, `.booking`, ek ke neeche ek |
| `.trip`, 800 px ya zyada | `.trip-picture`, `.trip-name`, `.booking`, saath-saath |
| `.booking` | `.times`, `.tickets`, `.buy` |
| `.times` | `9:00`, `9:35`, `10:15` |
| `.tickets` | `−`, `2 tickets`, `+` |

**Keyboard kya karta hai**

- `Ferry rules` link se Tab `9:00`, `9:35`, `10:15`, `−`, `+`, `Buy for ₹30` par jaata hai, aur phir `Call the jetty office` link par. Shift+Tab usi raaste wapas jaata hai.
- Har width par yahi hota hai.

**HTML me**

- Pehle heading wala hissa, phir picture, phir booking. Sirf picture, jo focus nahi leti, screen par alag jagah khadi ho sakti hai.
- Elements ko sirf unke apne parent ke andar khiskao. Saari classes, texts aur labels rehne do.

Jaise, bilkul `800px` par picture heading ke left me hai. 799 px par wo uske neeche hai.
