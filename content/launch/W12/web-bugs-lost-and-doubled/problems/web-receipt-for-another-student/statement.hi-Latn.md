> **Nilofer, fee counter 1, Sharma Classes se**
>
> Kal chaar baje dono counters par bheed thi. Maine Asha Nair, roll 12, ko chuna, 2000 likha aur **Take fee** dabaya. Receipt 241 nikli: roll 27, Bilal Ahmed, 1500 paid, 5000 still due. Theek usi pal counter 2 par Suresh Bilal se 1500 le raha tha. Uski apni receipt sahi thi. Asha ki mummy khush nahi thi.
>
> Paisa wahin hai jahan hona chahiye: list kehti hai ki Asha ke 7000 aur Bilal ke 5000 baaki hain. Jab main yahan akeli baithti hoon to jitni baar chahe dabaun, har receipt sahi aati hai. Shaam ko jab hum dono purani receipts dobara print karte hain, tab bhi aisa hua hai.

**Pata lagao kyun, aur theek karo.**

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `POST /api/fees`, body `{"roll": 12, "amount": 2000}` | `201` aur `{"no": 241, "roll": 12, "name": "Asha Nair", "amount": 2000, "balance": 7000}` |
| `GET /api/fees/241` | `200` aur wahi receipt ek baar aur |
| `GET /api/students` | `200` aur `[{"roll": 12, "name": "Asha Nair", "due": 7000}, …]` |

- Kitne bhi counters ek hi pal me maang sakte hain, nayi receipt bhi aur copy bhi, chahe student ek hi ho. Har ek ko wahi receipt milti hai jo usne maangi.
- `balance` wo hai jo is payment ke turant baad bacha. Har receipt ko agla khaali number milta hai.
- Amount 1 ya usse upar ka whole number na ho: `400`. Student par baaki se zyada: `409`. Aisa roll ya receipt na ho: `404`. Sabme `{"error": "..."}`, aur kuch nahi badalta.

`data/ledger.js` office ke purane computer se baat karta hai aur waisa hi rahega. Server `process.env.PORT` par sunta hai aur `express` use karta hai.
