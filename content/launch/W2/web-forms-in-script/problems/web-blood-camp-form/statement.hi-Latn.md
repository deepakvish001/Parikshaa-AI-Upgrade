Ek blood donation camp page par donors ke naam likhta hai. Browser ki apni jaanch band hai (`novalidate`), kyunki volunteers har field ke paas saaf shabd chahte hain. **`script.js` likho** taaki `#camp-form` bhejne par chaaron fields ki jaanch ho.

| Field | Khaali | Limit ke bahar |
|---|---|---|
| `#name` | `Write your name` | |
| `#age` | `Write your age` | `Age must be from 18 to 65` |
| `#weight` | `Write your weight` | `Weight must be 45 kg or more` |
| `#group` | `Choose your blood group` | |

18, 65 aur 45 chalte hain. Sirf spaces wala naam khaali gina jaata hai.

**Har baar jab form bheja jaaye** (button ya Enter se):

- **Har** galat field apna message apni line me dikhata hai, `#name-error`, `#age-error`, `#weight-error` ya `#group-error`, aur us par `aria-invalid="true"` lagta hai.
- Har sahi field ke liye wo line khaali hai aur `aria-invalid` attribute hai hi nahi.
- Focus **pehle** galat field par jaata hai, page ke order me.
- Kuch bhi galat ho to `#thanks` khaali hai. Sab sahi ho to wo kehta hai `Thank you, Meera Joshi. See you at the camp.`, type kiye naam ke saath, bahar ke spaces hata kar.

Page dobara load nahi hota, aur jo type hua wo fields me rehta hai.

**Example.** Age `17`, weight `44`, baaki sab sahi: do messages, aur focus age field me hai.
