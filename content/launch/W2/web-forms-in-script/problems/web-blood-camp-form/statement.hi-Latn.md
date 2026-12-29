**`script.js` likho** taaki `#camp-form` bhejne par chaaron fields check hon. Browser ki apni jaanch band hai (`novalidate`).

| Field | Khaali | Limit ke bahar |
|---|---|---|
| `#name` | `Write your name` | |
| `#age` | `Write your age` | `Age must be from 18 to 65` |
| `#weight` | `Write your weight` | `Weight must be 45 kg or more` |
| `#group` | `Choose your blood group` | |

18, 65, 45 allowed. Sirf spaces wala naam khaali.

**Har send par** (button ya Enter):

- **Har** galat field apni line me message, `#name-error`, `#age-error`, `#weight-error`, `#group-error`, aur `aria-invalid="true"`.
- Sahi field ki line khaali aur `aria-invalid` nahi.
- Focus **pehle** galat field par, page order me.
- Kuch galat ho to `#thanks` khaali. Sab sahi ho to `Thank you, Meera Joshi. See you at the camp.`, type kiye naam ke saath, bahar ke spaces hata kar.

Page reload nahi hota, typed text rehta hai.

**Example.** Age `17`, weight `44`, baaki sahi: do messages, focus age par.
