> **Kavita, front desk, Sharma Classes se**
>
> Naya enquiry form Monday ko laga. Tab se ek bhi parent use bhej nahi paaya. Wo naam, phone aur course bharte hain, **Send enquiry** dabate hain, aur page kehta hai "Something went wrong". Maine khud "Neha Verma", "98450 12345" aur "Class 10 Maths" ke saath try kiya: wahi hua. Pichle hafte ki do enquiries list me hain, to list theek hai. Page ko designer test kar chuka hai, aur doosri sites bhi isi address par bhejti hain: jo bheja jaata hai wo waisa hi rahna chahiye.

**Pata lagao kyun, aur theek karo.** Server ko jo bhi error milta hai, wo use apne log me likhta hai.

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `POST /api/enquiries`, body `{"name": "Neha Verma", "phone": "98450 12345", "course": "Class 10 Maths"}` | `201` aur `{"id": 3, "name": "Neha Verma", "phone": "9845012345", "course": "Class 10 Maths"}` |
| `GET /api/enquiries` | `200` aur list, sabse purani pehle |

- Phone ke aakhri das digit rakhe jaate hain: `+91 98450-12345` ban jaata hai `9845012345`.
- Jo phone list me pehle se hai, chahe kaise bhi likha ho, use `409` milta hai.
- Naam ya course na ho: `400`.
- Har mana karne ka jawab `{"error": "..."}` hai, aur kuch save nahi hota.

Server `process.env.PORT` par sunta hai aur `express` use karta hai.
