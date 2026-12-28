> **Leena, front desk, Sharma Classes se**
>
> Kabir Khanna ab shaam ko aata hai. Main **Morning batch** kholti hoon, uske naam ke saath Evening batch chunti hoon aur **Move** dabati hoon. Likha aata hai "Saved: Kabir Khanna, Evening batch", aur wo phir bhi morning list me khada hai. Agle din, server dobara start hone ke baad, wo sahi jagah tha. Naye students apni list me turant aa jaate hain.
>
> **Aur Mrs. Rao, evening teacher se:** subah jab main sabse pehle page kholti hoon, to galti se **Morning batch** dab jaata hai aur main turant **Evening batch** dabati hoon. Button aur heading Evening batch kehte hain, par neeche Asha, Bilal aur Mary khade hain. Dheere dabati hoon to sahi aata hai.

**Pata lagao kyun, aur theek karo.** Register office ke ek purane computer par hai aur slow hai; wo nahi badlega.

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `GET /api/batches/:id/students` | `200` aur `[{"roll": 4, "name": "Deven Patil"}, …]`, roll number se; `id` hai `morning`, `evening` ya `weekend` |
| `POST /api/batches/:id/students`, body `{"name": "Nida Siddiqui"}` | `201` aur `{"roll": 8, "name": "Nida Siddiqui", "batch": "weekend"}` |
| `PUT /api/students/:roll/batch`, body `{"batch": "evening"}` | `200` aur `{"roll": 3, "name": "Kabir Khanna", "batch": "evening"}` |
| `GET /api/students/:roll` | `200` aur student, jaise move ke baad |
| `GET /api/health` | `200` aur `{"reads": 2}`: start se ab tak register se kitni lists padhi gayi |

- Move ka jawab aate hi har list sahi hai.
- Jab tak koi move ya join nahi karta, ek list register se ek hi baar padhi jaati hai, chahe kitni baar maangi jaaye.
- Page hamesha us batch ke students dikhata hai jo aakhir me dabaya gaya.
- Aisa student ya batch nahi: `404`. Aise batch me move jo hai hi nahi: `400`. Dono `{"error": "..."}` ke saath.

Server `process.env.PORT` par sunta hai aur `express` use karta hai.
