Mahine ke aakhri din Panchganga milk cooperative apna hisaab dekhti hai. Teen collections hain, aur saara paisa poore paise me hai:

```json
{ "_id": 14, "name": "Savita Patil" }
{ "member": 14, "paise": 28600 }
{ "member": 14, "paise": 20000 }
```

Pehla `members` se hai, jahan `_id` member number hai. Doosra `pours` se: ek pour ka doodh kitne ka tha. Teesra `payments` se: jo paisa member ko mil chuka hai. Ek member ke kai pours aur kai payments ho sakte hain, ya ek bhi nahi.

**`reports.js` me `balances(db)` poora karo.** Use database milta hai aur wo list lautata hai; `server.js` use bhejta hai aur tay hai.

**`GET /balances`** ka jawab `200` hai aur `members` ke **har** document ki ek line, sabse chhota member number pehle:

```json
[
  { "member": 14, "name": "Savita Patil", "earned": 50600, "paid": 25000, "balance": 25600 },
  { "member": 21, "name": "Anil Kamble", "earned": 13200, "paid": 0, "balance": 13200 },
  { "member": 27, "name": "Farida Mulla", "earned": 0, "paid": 0, "balance": 0 },
  { "member": 33, "name": "Ramesh Jadhav", "earned": 0, "paid": 10000, "balance": -10000 }
]
```

- `earned` member ke saare pours ka jod hai, `paid` saare payments ka jod, aur jahan koi nahi wahan `0`.
- `balance` matlab `earned` minus `paid`. Jise advance mila hai uska balance 0 se neeche hota hai.
- Same rakam ke do pours, ya do payments, phir bhi do hi hain.
- Jo number `members` me nahi hai uske pours aur payments chhod diye jaate hain.
- Koi aur field nahi honi chahiye. Members na hon to jawab `[]` hai.
