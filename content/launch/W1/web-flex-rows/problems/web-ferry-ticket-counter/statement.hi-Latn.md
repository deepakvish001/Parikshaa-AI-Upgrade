**`index.html` me order theek karo, phir `style.css` ke end ke rules.** Abhi page dikhne me sahi hai, par Tab koodta hai: pehle `Buy for ₹30`, phir `+`, phir upar.

**Screen par**, upar se neeche aur left se right:

| Hissa | Screen par order |
|---|---|
| `.trip`, 800 px se kam | `.trip-name`, `.trip-picture`, `.booking`, ek ke neeche ek |
| `.trip`, 800 px ya zyada | `.trip-picture`, `.trip-name`, `.booking`, saath-saath |
| `.booking` | `.times`, `.tickets`, `.buy` |
| `.times` | `9:00`, `9:35`, `10:15` |
| `.tickets` | `−`, `2 tickets`, `+` |

**Keyboard**

- `Ferry rules` link se Tab `9:00`, `9:35`, `10:15`, `−`, `+`, `Buy for ₹30`, phir `Call the jetty office` link par jaaye. Shift+Tab usi raaste wapas.
- Har width par yahi.

**HTML**

- Pehle heading wala hissa, phir picture, phir booking. Sirf picture, jo focus nahi leti, screen par alag jagah ho sakti hai.
- Elements ko sirf apne parent ke andar hi khiskao. Classes, texts aur labels wahi.

Jaise, `800px` par picture heading ke left me. 799 px par neeche.
