> **Shabnam, menu desk, Annapurna Caterers se**
>
> Saturday ko maine menu par do dishes daali. Pehle Kesar Phirni, ek sweet, ₹0 par, kyunki rate tay nahi hua tha. Page ne kaha "Saved: Kesar Phirni, ₹0 a plate" aur form khaali kar diya. Phir Paneer Tikka ₹110 par, aur phir se Saved. Sunday ko menu par Phirni thi hi nahi, aur Paneer Tikka purane ₹95 par tha. Agar kuch nahi kar sakte to bata to do! Rate badalna bhi aisa hi hai: Dal Makhani ke liye 0 likha, "Saved", aur wo ab bhi ₹70 hai. Sahi rate wali dishes save ho jaati hain.
>
> **Aur Raju, kitchen se:** mera tablet usi address par dishes bhejta hai aur sirf status dekhta hai. Usne bhi ₹0 wali Phirni par tick laga diya. Paneer Tikka par nahi lagaya.

**Pata lagao kyun, aur theek karo.**

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `POST /api/menu`, body `{"dish": "Kesar Phirni", "kind": "Sweet", "rate": 55}` | `201` aur `{"id": 6, "dish": "Kesar Phirni", "kind": "Sweet", "rate": 55}` |
| … kuch kam ya galat ho | `400`, rate ke liye `{"error": "The rate is a whole number from 1 to 2000"}` |
| … dish pehle se ho | `409` aur `{"error": "Paneer Tikka is on the menu already"}` |
| `PATCH /api/menu/:id`, body `{"rate": 75}` | `200` aur dish; `400` upar jaisa; aisi dish na ho to `404` |
| `GET /api/menu` | `200` aur list |

Page par:

- Save hua: hari line (`role="status"`) kehti hai `Saved: Kesar Phirni, ₹55 a plate`, aur form khaali ho jaata hai.
- Mana hua: laal line (`role="alert"`) server ka `error` kehti hai, word ba word, aur jo likha tha wo rehta hai.
- Ek waqt me dono me se ek hi line me text hota hai.

Mana karne ke words jaise hain waise sahi hain. Server `process.env.PORT` par sunta hai aur `express` use karta hai.
