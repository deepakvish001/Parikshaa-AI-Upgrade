Parents annual day ka page slow phone par kholte hain. Padhna shuru karte hi photo aati hai aur text neeche uchhal jaata hai. Photo aane tak browser ko pata nahi hota ki wo kitni badi hai. **`index.html` me har photo ka asli size uske `<img>` par likho, aur batao ki kaunsi photos ruk sakti hain.**

| `id` | `width` | `height` |
|---|---|---|
| `stage` | 1200 | 600 |
| `choir` | 600 | 800 |
| `drama` | 800 | 600 |
| `prizes` | 600 | 600 |
| `crowd` | 1200 | 480 |

Niyam:

- `width` aur `height` `<img>` ke attributes hain. Sirf number likho, `px` nahi.
- Wall ki chaar photos (`choir`, `drama`, `prizes`, `crowd`) page par neeche hain. Un par `loading="lazy"` bhi lagao: tab browser photo tabhi mangata hai jab padhne wala uske paas pahunchta hai.
- `stage` sabse pehle dikhti hai, isliye wo lazy nahi honi chahiye.
- `style` mat jodo. `style.css` har photo ko uski jagah me pehle se bitha deta hai, phone par bhi, jahan har photo ka aakaar wahi rehna chahiye.

Example: phone par `stage` karib 300 px chaudi hai. Sahi numbers hon to browser photo aane se pehle hi 150 px oonchi jagah rakh leta hai, aur neeche ke shabd hilte nahi.
