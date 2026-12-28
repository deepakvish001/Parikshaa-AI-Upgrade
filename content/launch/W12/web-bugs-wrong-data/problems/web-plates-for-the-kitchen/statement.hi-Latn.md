> **Salim, head cook, Annapurna Caterers se**
>
> Sunday 22 November, subah 7 baje. Verma ki haldi me 10 plates hain. Unka phone aaya ki 5 aur chahiye, to maine **More plates** me 5 likha aur **Add** dabaya. Board kehta hai 105! Hum sau logon ke pyaaz kaatne hi wale the. Aur board sabse chhote function se sabse bade tak jaana chahiye, kyunki hum usi order me pakaate hain. Mere jodne se pehle wo 10 se shuru hua, phir 100, phir 20, phir 9, phir 250. Imran apni van ke phone se plates jodta hai. Usne Qureshi ke walima me 5 jode to sahi aaya: 255. Page aur phones teen kitchens me chalte hain, unhe waisa hi rehna hai.

**Pata lagao kyun, aur theek karo.**

Kaise chalna chahiye:

| Request | Jawab |
|---|---|
| `GET /api/functions` | `200` aur saare functions, pakaane ke order me |
| `POST /api/functions/1/more`, body `{"plates": "5"}` (page) ya `{"plates": 5}` (phone) | `200` aur `{"id": 1, "name": "Verma, haldi", "hall": "At home, Hazratganj", "plates": 15}` |
| `POST /api/functions`, body `{"name": "Bose, birthday", "hall": "Cantonment Club", "plates": "40"}` ya `40` | `201` aur `{"id": 6, "name": "Bose, birthday", "hall": "Cantonment Club", "plates": 40}` |

- Pakaane ka order: sabse kam plates pehle. Barabar plates wale do functions naam se, A se Z.
- Har jawab me `plates` ek number hai, purane functions me bhi.
- Jo plates bheji jaati hain wo 1 se 5000 tak ka poora number hai. Khaali field, 0, `"2.5"` ya `"five"` ko `400`.
- Naam ya hall na ho: `400`. Aisa number jo kisi function ka nahi: `404`.
- Har mana karne ka jawab `{"error": "..."}` hai, aur kuch nahi badalta.

Server `process.env.PORT` par sunta hai aur `express` use karta hai.
