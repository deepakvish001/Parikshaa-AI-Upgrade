**`index.html` me har photo ka asli size uske `<img>` par likho, aur ruk sakne wali photos mark karo.** Abhi photo aate hi text neeche uchhalta hai, kyunki browser ko uska size pata nahi.

| `id` | `width` | `height` |
|---|---|---|
| `stage` | 1200 | 600 |
| `choir` | 600 | 800 |
| `drama` | 800 | 600 |
| `prizes` | 600 | 600 |
| `crowd` | 1200 | 480 |

Niyam:

- `width` aur `height` `<img>` ke attributes hain. Sirf number likho, `px` nahi.
- Wall ki chaar photos (`choir`, `drama`, `prizes`, `crowd`) page par neeche hain. Un par `loading="lazy"` bhi lagao: tab browser photo tabhi mangata hai jab reader paas pahunchta hai.
- `stage` sabse pehle dikhti hai, isliye wo lazy na ho.
- `style` mat jodo. `style.css` har photo ko uski jagah me pehle se bithata hai, phone par bhi, jahan har photo ka aakaar wahi rehta hai.

Example: phone par `stage` karib 300 px chaudi hai. Sahi numbers hon to browser photo aane se pehle 150 px oonchi jagah rakh leta hai.
