> **Nasreen Baig, accounts, Sharma Classes se**
>
> Saturday ko maine parents ko phone karne ke liye poori fees ki list dekhi, page dar page, **Next** se. Upar ki line kehti hai 24 students. Maine 22 naam gine. Page 1 par aakhri Imran Qureshi hai, page 2 par pehla Jatin Mehra, aur Ishita Bose, jise in dono ke beech hona chahiye aur jiske ₹10,200 baaki hain, kisi page par nahi hai. "ish" search karun to wo mil jaati hai.
>
> Doosri baat: main "ra" likhti hoon, **Fees due** par tick karti hoon, aur mujhe Rahul Verma aur Ravi Shankar chahiye. Mujhe wo saare aath milte hain jinka kuch baaki hai, Zoya Mirza bhi, jaise maine kuch likha hi nahi. Sirf search sahi hai aur sirf tick bhi sahi hai.

**Pata lagao kyun, aur theek karo.**

Kaise chalna chahiye: `GET /api/students?page=1&q=ish&due=yes` deta hai `200` aur

```json
{"students": [{"roll": 23, "name": "Ishita Bose", "phone": "9833819607", "tuition": 9000, "books": 1200}], "page": 1, "more": false}
```

- Ek page par das students, naam ke order me; ek hi naam ke do hon to roll number se. `more` batata hai ki aage page hai ya nahi.
- `q`: naam ya phone isse shuru hota hai, letters chhote hon ya bade. Har sign ka matlab wahi sign hai.
- `due=yes`: sirf wo students jinka tuition ya books ka paisa baaki hai.
- Dono hon to student dono me fit hona chahiye. Teeno me se koi bhi chhoda ja sakta hai; tab `page` 1 hai.
- Aakhri ke baad wala page `200` hai, khaali list ke saath. `page` agar 1 se shuru hone wala poora number nahi: `400` aur `{"error": "..."}`.
- `GET /api/students/summary` deta hai `{"students": 24, "owing": 8, "rupees": 37250}`.

Server `process.env.PORT` par sunta hai, database `process.env.MONGO_URL` par hai, aur `express` aur `mongodb` hain.
