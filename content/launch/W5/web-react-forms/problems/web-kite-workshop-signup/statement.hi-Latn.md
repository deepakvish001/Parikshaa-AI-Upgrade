Log is form se kite workshop me naam likhate hain. Form madad kare, daante nahi. **`workshop-form.jsx` me component `WorkshopForm` ko chalao.** Baaki files fixed hain. Labels, ids aur `noValidate` waise hi rakho.

| Field | Kab sahi | Error text | Error ki id |
|---|---|---|---|
| Full name | spaces ke alawa kuch likha ho | `Write your name` | `person-error` |
| Phone | poore 10 digits, aur kuch nahi | `Write 10 digits` | `phone-error` |
| Batch | Morning ya Evening chuna ho | `Choose a batch` | `batch-error` |

- **Kab.** Insaan field me pehli baar likh raha ho to error nahi. Field ek baar chhod diya, ya form bhej diya, to jab bhi value galat ho uska error dikhta hai. Value sahi hote hi wo chala jaata hai.
- **Kaise.** Jis field ka error dikh raha hai us par `aria-invalid="true"` hai, aur uske `aria-describedby` me error ki id hai. Baaki fields mark nahi hote.
- **Join the workshop**, ya field me Enter, form bhejta hai aur page dobara load nahi hota. Kuch galat ho to saare errors dikhte hain, focus page ke pehle galat field me jaata hai, aur `#result` khaali hai.
- Sab sahi ho to `#result` kehta hai `Asha, you are in the Evening batch`.

**Example.** Phone me `98` likho: error nahi. Tab dabao: `Write 10 digits`. **Join the workshop** dabao: teen errors, aur focus Full name me.
